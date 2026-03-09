const validator = require('validator');

const DEFAULT_FIELDS = ['id', 'usuario_creacion_id', 'cuenta_id', 'createdAt', 'updatedAt', 'deletedAt'];

const isMissing = (value) => value === undefined || value === null;
const isEmptyString = (value) => typeof value === 'string' && value.trim() === '';

const removeForbiddenFields = (body, fields = []) => {
	const allFields = [...DEFAULT_FIELDS, ...fields];
	for (const field of allFields) {
		if (Object.prototype.hasOwnProperty.call(body, field)) delete body[field];
	}
};

const normalizeNumberEmptyToNull = (tipo, valor, body, campo) => {
	if (tipo === 'number' && isEmptyString(valor)) {
		body[campo] = null;
		return null;
	}
	return valor;
};

const validateRequired = (requerido, existe, valor, msg, campo) => {
	if (requerido && (!existe || isMissing(valor) || isEmptyString(valor))) {
		const error = new Error(msg || `El campo ${campo} es requerido`);
		error.name = 'VALIDATION_ERROR';
		throw error;
	}
};

const validateNumber = (valor, body, campo) => {
	if (typeof valor === 'number' && !isNaN(valor)) return true;
	if (typeof valor === 'string' && valor.trim() !== '' && !isNaN(Number(valor))) {
		body[campo] = Number(valor);
		return true;
	}
	return false;
};

const validateBoolean = (valor, body, campo) => {
	if (typeof valor === 'boolean') return true;
	if (valor === 0 || valor === 1) return true;
	if (valor === '0' || valor === '1') {
		body[campo] = valor === '1' ? 1 : 0;
		return true;
	}
	if (valor === 'true' || valor === 'false') {
		body[campo] = valor === 'true' ? 1 : 0;
		return true;
	}
	return false;
};

const validateByType = (tipo, valor, body, campo) => {
	switch (tipo) {
		case 'string':
			return typeof valor === 'string';
		case 'number':
			return validateNumber(valor, body, campo);
		case 'boolean':
			return validateBoolean(valor, body, campo);
		case 'email':
			return typeof valor === 'string' && validator.isEmail(valor);
		case 'array':
			return Array.isArray(valor);
		case 'object':
			return typeof valor === 'object' && !Array.isArray(valor) && valor !== null;
		default:
			return typeof tipo === 'function' ? tipo(valor) : true;
	}
};

const form = {
	/**
	 * Valida campos y elimina campos prohibidos antes de validar
	 * @param {object} body - Objeto a validar
	 * @param {array} reglas - Reglas de validación
	 * @param {array} fields - Campos adicionales a eliminar.
	 */
	checkFields(body, reglas, fields = []) {
		removeForbiddenFields(body, fields);

		for (const [campo, tipo, requerido, msg] of reglas) {
			const existe = Object.prototype.hasOwnProperty.call(body, campo);
			let valor = body[campo];

			valor = normalizeNumberEmptyToNull(tipo, valor, body, campo);
			validateRequired(requerido, existe, valor, msg, campo);

			if (!existe || isMissing(valor) || !tipo) continue;

			const valido = validateByType(tipo, valor, body, campo);
			if (!valido) {
				const error = new Error(msg || `El campo ${campo} no es válido`);
				error.name = 'VALIDATION_ERROR';
				throw error;
			}
		}
	},
};

module.exports = form;
