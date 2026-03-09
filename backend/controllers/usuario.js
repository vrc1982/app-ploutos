// LIBS
const path = require('path');
const bcrypt = require('bcrypt');
const validator = require('validator');

// GLOBALS
const globals = require('@root/globals');

// MODELS
const { Sequelize, Usuario } = require('@root/db/models');

// UTILS
const utilsDb = require('@root/utils/db');
const utilsForm = require('@root/utils/form');

// DATA
const Model = Usuario;
const name = 'usuario';

const getData = async (params) => {
	// WHERE
	const where = {};

	// CUENTA
	where['cuenta_id'] = params['user'].cuenta.id;

	// FILTER
	if (params['activo']) where['activo'] = params['activo'];
	if (params['nombre']) where['nombre'] = { [Sequelize.Op.like]: params['nombre'] + '%' };
	if (params['apellido']) where['apellido'] = { [Sequelize.Op.like]: params['apellido'] + '%' };
	if (params['email']) where['email'] = { [Sequelize.Op.like]: params['email'] + '%' };

	// CONFIG
	const config = {
		raw: true,
		logging: false,
		attributes: ['id', 'nombre', 'apellido', 'email', 'activo'],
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
		// WHERE
		const where = {};

		// CUENTA
		where['cuenta_id'] = req.user.cuenta.id;

		// DATA
		let data = await Model.findAll({
			raw: true,
			logging: false,
			attributes: ['id', [Sequelize.fn('CONCAT_WS', ' ', Sequelize.col('nombre'), Sequelize.col('apellido')), 'nombre_completo']],
			order: [[Sequelize.col('nombre_completo'), 'ASC']],
			where,
		});

		// FORMAT
		data = data.reduce((acc, { id, nombre_completo }) => {
			acc[id] = nombre_completo;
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
		// WHERE
		const where = {};

		// CUENTA
		where['cuenta_id'] = req.user.cuenta.id;

		// ID
		where.id = req.params.id;

		// DATA
		const data = await Model.findOne({
			raw: true,
			logging: false,
			attributes: ['id', 'nombre'],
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
		// VALIDATE UNIQUE
		await utilsDb.validateUnique(Model, req, 'create', ['email']);

		// CUSTOM DATA
		req.body.cuenta_id = req.user.cuenta.id;
		req.body.clave = bcrypt.hashSync(req.body.clave, 10);

		// CREATE
		const usuario = await Model.create(req.body, { logging: false });

		// WEB SOCKET
		globals.ws.clients.forEach((client) => {
			client.send(name + '/getAll');
		});

		// SEND
		res.status(200).send({ message: 'El usuario se ha creado correctamente', id: usuario.id });
	} catch (error) {
		console.error('CATCH ERROR: ', error);
		res.status(500).send({ message: utilsDb.getError(error) });
	}
};

const update = async (req, res) => {
	try {
		// VALIDATE UNIQUE
		await utilsDb.validateUnique(Model, req, 'update', ['email']);

		// WHERE
		const where = {};

		// CUENTA
		where['cuenta_id'] = req.user.cuenta.id;

		// ID
		where.id = req.params.id;

		// CLAVE
		req.body.clave ? (req.body.clave = bcrypt.hashSync(req.body.clave, 10)) : delete req.body.clave;

		// UPDATE & RESTORE
		await Model.restore({ where, logging: false });
		await Model.update(req.body, { where, logging: false });

		// WEB SOCKET
		globals.ws.clients.forEach((client) => {
			if (req.body.activo === '0') {
				client.send('closeSessionUsuario&' + req.params.id);
			}

			client.send(name + '/getAll');
			client.send(name + '/getOne&' + req.params.id);
			client.send('refreshUser&' + req.params.id);
		});

		// SEND
		res.status(200).send({ message: 'El usuario se ha actualizado correctamente' });
	} catch (error) {
		console.error('CATCH ERROR: ', error);
		res.status(500).send({ message: utilsDb.getError(error) });
	}
};

const destroy = async (req, res) => {
	try {
		// WHERE
		const where = {};

		// CUENTA
		where['cuenta_id'] = req.user.cuenta.id;

		// ID
		where.id = req.params.id;

		// DESTROY
		await Model.destroy({ where, logging: false });

		// WEB SOCKET
		globals.ws.clients.forEach((client) => {
			client.send('closeSessionUsuario&' + req.params.id);
			client.send(name + '/getAll');
		});

		// SEND
		res.status(200).send({ message: 'El usuario se ha eliminado correctamente' });
	} catch (error) {
		console.error('CATCH ERROR: ', error);
		res.status(500).send({ message: utilsDb.getError(error) });
	}
};

const exportCSV = async function (req, res) {
	try {
		// WORKER
		const { Worker } = require('worker_threads');
		const worker = new Worker(path.join(globals.basePath, 'workers', 'exportCSV.js'), {
			workerData: {
				name,
				query: req.query,
				user: req.user,
				keys: [
					{ field: 'activo_value', title: 'Estado' },
					{ field: 'nombre', title: 'Nombre' },
					{ field: 'apellido', title: 'Apellido' },
					{ field: 'email', title: 'Email' },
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
		// DOWNLOAD
		res.download(path.join(globals.basePath, 'files', name, req.params.id + '.csv'), 'Usuarios.csv');
	} catch (error) {
		console.error('CATCH ERROR: ', error);
		res.status(500).send({ message: utilsDb.getError(error) });
	}
};

module.exports = { getData, getAll, getList, getOne, create, update, destroy, exportCSV, download };
