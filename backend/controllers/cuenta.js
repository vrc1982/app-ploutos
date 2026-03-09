// LIBS
const path = require('path');

// GLOBALS
const globals = require('@root/globals');

// MODELS
const { Sequelize, Cuenta } = require('@root/db/models');

// UTILS
const utilsDb = require('@root/utils/db');
const utilsDate = require('@root/utils/date');
const utilsForm = require('@root/utils/form');

// DATA
const Model = Cuenta;
const name = 'cuenta';

const getData = async (params) => {
	// MASTER
	if (!params.user.master) return res.status(403).send({ message: 'Permiso denegado' });

	// WHERE
	const where = {};

	// FILTER
	if (params['activa']) where['activa'] = params['activa'];
	if (params['nombre']) where['nombre'] = { [Sequelize.Op.like]: params['nombre'] + '%' };
	if (params['fecha_inicio']) where['fecha_inicio'] = { [Sequelize.Op.gte]: params['fecha_inicio'][0] + ' 00:00:00', [Sequelize.Op.lte]: params['fecha_inicio'][1] + ' 23:59:59' };
	if (params['plan']) where['plan'] = { [Sequelize.Op.like]: params['plan'] + '%' };
	if (params['cuota']) where['cuota'] = params['cuota'];

	// CONFIG
	const config = {
		raw: true,
		logging: false,
		attributes: ['id', 'nombre', 'activa', 'fecha_inicio', 'plan', 'cuota'],
		where,
	};

	// PAGE & LIMIT
	if (params['page'] && params['limit']) {
		config.offset = ((params['page'] || 1) - 1) * params['limit'];
		config.limit = params['limit'];
	}

	// DATA
	const { count, rows } = await Model.findAndCountAll(config);

	// FORMAT
	for (const row of rows) {
		row.activa_type = row.activa === 1 ? 'success' : 'danger';
		row.activa_value = row.activa === 1 ? 'Activa' : 'Inactiva';
		row.cuota = row.cuota !== null ? row.cuota.toLocaleString() : '';
		row.fecha_inicio = utilsDate.formatDate(row.fecha_inicio);
	}

	// RETURN
	return {
		rows,
		count,
	};
};

const getAll = async function (req, res) {
	try {
		// PAGE SIZE
		const limit = 20;

		// DATA
		const { rows, count } = await getData({ limit, ...req.query, user: req.user });

		// SEND
		res.status(200).send({
			data: rows,
			total: count,
			pageSize: limit,
		});
	} catch (error) {
		console.error('CATCH ERROR: ', error);
		res.status(500).send({ message: utilsDb.getError(error) });
	}
};

const getList = async function (req, res) {
	try {
		// MASTER
		if (!req.user.master) return res.status(403).send({ message: 'Permiso denegado' });

		// DATA
		let data = await Model.findAll({
			raw: true,
			logging: false,
			attributes: ['id', 'nombre'],
			order: [['nombre']],
		});

		// FORMAT
		data = data.reduce((acc, { id, nombre }) => {
			acc[id] = nombre;
			return acc;
		}, {});

		// SEND
		res.status(200).send({ data });
	} catch (error) {
		console.error('CATCH ERROR: ', error);
		res.status(500).send({ message: utilsDb.getError(error) });
	}
};

const getOne = async function (req, res) {
	try {
		// MASTER
		if (!req.user.master) return res.status(403).send({ message: 'Permiso denegado' });

		// WHERE
		const where = {};

		// ID
		where.id = req.params.id;

		// DATA
		const data = await Model.findOne({
			raw: true,
			logging: false,
			attributes: [
				'id',
				'nombre',
				'activa',
				'fecha_inicio',
				'plan',
				'cuota',
				'remitentes',
				'velocidad',
				'adjuntos',
				'pie_pagina',
				'punto_enlace',
				'cuentas_ses',
				'limpieza_rebotados',
				'limpieza_no_abiertos',
			],
			where,
		});

		// SEND
		res.status(200).send({ data: data });
	} catch (error) {
		console.error('CATCH ERROR: ', error);
		res.status(500).send({ message: utilsDb.getError(error) });
	}
};

const create = async (req, res) => {
	try {
		// MASTER
		if (!req.user.master) return res.status(403).send({ message: 'Permiso denegado' });

		// CHECK FIELDS
		const reglasCreate = [
			['nombre', 'string', true, 'El campo nombre es requerido'],
			['fecha_inicio', 'string', true, 'El campo fecha_inicio es requerido'],
			['activa', 'boolean', true, 'El campo activa debe ser 0 o 1'],
			['plan', 'string', true, 'El campo plan es requerido'],
			['cuota', 'number', true, 'El campo cuota es requerido'],
			['remitentes', 'array', true, 'El campo remitentes es requerido'],
			['velocidad', 'number', true, 'El campo velocidad es requerido'],
			['adjuntos', 'string', true, 'El campo adjuntos es requerido'],
			['pie_pagina', 'string', true, 'El campo pie_pagina es requerido'],
			['punto_enlace', 'string', false, 'El campo punto_enlace debe ser texto'],
			['cuentas_ses', 'array', true, 'El campo cuentas_ses es requerido'],
			['limpieza_rebotados', 'boolean', true, 'El campo limpieza_rebotados debe ser 0 o 1'],
			['limpieza_no_abiertos', 'boolean', true, 'El campo limpieza_no_abiertos debe ser 0 o 1'],
		];
		utilsForm.checkFields(req.body, reglasCreate);

		// VALIDATE UNIQUE
		await utilsDb.validateUnique(Model, req, 'create', ['nombre'], false);

		// CREATE
		const cuenta = await Model.create(req.body, { logging: false });

		// WEB SOCKET
		globals.ws.clients.forEach((client) => {
			client.send(name + '/getAll');
			client.send(name + '/getList');
		});

		// SEND
		res.status(200).send({ message: 'La cuenta se ha creado correctamente', id: cuenta.id });
	} catch (error) {
		console.error('CATCH ERROR: ', error);
		res.status(500).send({ message: utilsDb.getError(error) });
	}
};

const update = async (req, res) => {
	try {
		// MASTER
		if (!req.user.master) return res.status(403).send({ message: 'Permiso denegado' });

		// CHECK FIELDS
		const reglasUpdate = [
			['nombre', 'string', false, 'El campo nombre debe ser texto'],
			['fecha_inicio', 'string', false, 'El campo fecha_inicio debe ser texto'],
			['activa', 'boolean', false, 'El campo activa debe ser 0 o 1'],
			['plan', 'string', false, 'El campo plan debe ser texto'],
			['cuota', 'number', false, 'El campo cuota debe ser numérico'],
			['remitentes', 'array', false, 'El campo remitentes debe ser texto'],
			['velocidad', 'number', false, 'El campo velocidad debe ser numérico'],
			['adjuntos', 'string', false, 'El campo adjuntos debe ser texto'],
			['pie_pagina', 'string', false, 'El campo pie_pagina debe ser texto'],
			['punto_enlace', 'string', false, 'El campo punto_enlace debe ser texto'],
			['cuentas_ses', 'array', false, 'El campo cuentas_ses debe ser texto'],
			['limpieza_rebotados', 'boolean', false, 'El campo limpieza_rebotados debe ser 0 o 1'],
			['limpieza_no_abiertos', 'boolean', false, 'El campo limpieza_no_abiertos debe ser 0 o 1'],
		];
		utilsForm.checkFields(req.body, reglasUpdate);

		// VALIDATE UNIQUE
		await utilsDb.validateUnique(Model, req, 'update', ['nombre'], false);

		// WHERE
		const where = {};

		// ID
		where['id'] = req.params.id;

		// RESTORE & UPDATE
		await Model.restore({ where, logging: false });
		await Model.update(req.body, { where, logging: false });

		// WEB SOCKET
		globals.ws.clients.forEach((client) => {
			if (req.body.activa == 0) {
				client.send('closeSessionCuenta&' + req.params.id);
			}

			client.send(name + '/getAll');
			client.send(name + '/getList');
			client.send(name + '/getOne&' + req.params.id);
		});

		// SEND
		res.status(200).send({ message: 'La cuenta se ha actualizado correctamente' });
	} catch (error) {
		console.error('CATCH ERROR: ', error);
		res.status(500).send({ message: utilsDb.getError(error) });
	}
};

const destroy = async (req, res) => {
	try {
		// MASTER
		if (!req.user.master) return res.status(403).send({ message: 'Permiso denegado' });

		// WHERE
		const where = {};

		// ID
		where['id'] = req.params.id;

		// DESTROY
		await Model.destroy({ where, logging: false });

		// WEB SOCKET
		globals.ws.clients.forEach((client) => {
			client.send('closeSessionCuenta&' + req.params.id);
			client.send(name + '/getAll');
			client.send(name + '/getList');
		});

		// SEND
		res.status(200).send({ message: 'La cuenta se ha eliminado correctamente' });
	} catch (error) {
		console.error('CATCH ERROR: ', error);
		res.status(500).send({ message: utilsDb.getError(error) });
	}
};

const exportCSV = async function (req, res) {
	try {
		// MASTER
		if (!req.user.master) return res.status(403).send({ message: 'Permiso denegado' });

		// WORKER
		const { Worker } = require('worker_threads');
		const worker = new Worker(path.join(globals.basePath, 'workers', 'exportCSV.js'), {
			workerData: {
				name,
				query: req.query,
				user: req.user,
				keys: [
					{ field: 'activa_value', title: 'Estado' },
					{ field: 'nombre', title: 'Nombre' },
					{ field: 'fecha_inicio', title: 'Fecha envío' },
					{ field: 'plan', title: 'Plan' },
					{ field: 'cuota', title: 'Cuota' },
				],
				dir: path.join(globals.basePath, 'files', name),
			},
		});

		// SEND
		worker.on('message', (id) => {
			res.status(200).send({ id });
		});
	} catch (error) {
		console.error('CATCH ERROR: ', error);
		res.status(500).send({ message: utilsDb.getError(error) });
	}
};

const download = async function (req, res) {
	try {
		// MASTER
		if (!req.user.master) return res.status(403).send({ message: 'Permiso denegado' });

		// DOWNLOAD
		res.download(path.join(globals.basePath, 'files', name, req.params.id + '.csv'), 'Cuentas.csv');
	} catch (error) {
		console.error('CATCH ERROR: ', error);
		res.status(500).send({ message: utilsDb.getError(error) });
	}
};

module.exports = { getData, getAll, getList, getOne, create, update, destroy, exportCSV, download };
