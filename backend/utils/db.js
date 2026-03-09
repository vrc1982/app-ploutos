// MODELS
const { Sequelize } = require('@root/db/models');

const db = {
	getError(data) {
		let error = 'Error desconocido';

		if (data.original && data.original.sqlMessage) error = data.original.sqlMessage;

		if (data.name === 'SequelizeValidationError') {
			if (data.errors[0].validatorKey == 'notEmpty') error = 'Campo "' + data.errors[0].path + '" es requerido';
			if (data.errors[0].validatorKey == 'isEmail') error = 'Email "' + data.errors[0].path + '" no es válido';
			if (data.errors[0].validatorKey == 'isInt') error = 'Campo "' + data.errors[0].path + '" debe ser un número entero';
			if (data.errors[0].validatorKey == 'isDecimal') error = 'Campo "' + data.errors[0].path + '" debe ser un número entero o decimal';
			if (data.errors[0].validatorKey == 'isUrl') error = 'Campo "' + data.errors[0].path + '" debe ser una url válida';
		}

		if (data.name === 'SequelizeDatabaseError' && data.original.code == 'ER_DATA_TOO_LONG') {
			error = 'Campo ' + data.original.sqlMessage.split("'")[1] + ' sobrepasa el largo permitido';
		}

		if (data.name === 'SequelizeDatabaseError' && data.original.code == 'ER_TRUNCATED_WRONG_VALUE_FOR_FIELD') {
			error = 'Valor no permitido para el campo ' + data.original.sqlMessage.split("'")[3];
		}

		if (data.name === 'SequelizeDatabaseError' && data.original.code == 'ER_BAD_FIELD_ERROR') {
			error = 'Campo ' + data.original.sqlMessage.split("'")[1] + ' desconocido';
		}

		if (data.name === 'SequelizeEagerLoadingError') {
			error = 'SequelizeEagerLoadingError';
		}

		if (data.name === 'UNIQUE_CONSTRAINT_ERROR' || data.name === 'VALIDATION_ERROR') {
			error = data.message;
		}

		return error;
	},

	async validateUnique(Model, req, mode, fields, validateClienteId = true) {
		const unique = [];

		for (const field of fields) {
			const where = {};
			let fieldIdentifier;

			// Si es combinación de campos únicos
			if (Array.isArray(field)) {
				let allPresent = true;
				for (const fieldName of field) {
					if (!(fieldName in req.body)) {
						allPresent = false;
						break;
					}
				}
				if (!allPresent) continue; // Si falta alguno, no validar
				for (const fieldName of field) {
					where[fieldName] = req.body[fieldName];
				}
				fieldIdentifier = field.join(' + ');
			} else {
				// Campo único individual
				if (!(field in req.body)) continue; // Si no viene, no validar
				where[field] = req.body[field];
				fieldIdentifier = field;
			}

			// Siempre agregar cliente_id si existe en los datos
			if (validateClienteId) where['cliente_id'] = req.user.cliente.id;

			// Agregar condición de exclusión para updates
			if (mode === 'update') {
				where['id'] = {
					[Sequelize.Op.ne]: req.params.id,
				};
			}

			// Verificar si existe duplicado
			const count = await Model.count({ where });
			if (count) {
				unique.push(fieldIdentifier);
			}
		}

		// Lanzar excepción si hay campos duplicados
		if (unique.length > 0) {
			const error = new Error(this.getUniqueErrorMessage(mode, [...unique]));
			error.name = 'UNIQUE_CONSTRAINT_ERROR';
			throw error;
		}

		return true; // Validación exitosa
	},

	// Función helper para generar mensajes de error más elegantes
	getUniqueErrorMessage(mode, fields) {
		if (!fields || fields.length === 0) return null;

		const actionPhrase = mode === 'create' ? 'ha creado' : 'ha actualizado';

		if (fields.length === 1) {
			return `El registro no se ${actionPhrase} ya que el campo ${fields[0]} está duplicado`;
		}

		const lastField = fields.pop();
		return `El registro no se ${actionPhrase} ya que los campos ${fields.join(', ')} y ${lastField} están duplicados`;
	},
};

module.exports = db;
