export const messages = {
	general: {
		descartarCambios: 'Tienes cambios sin guardar<br>¿Deseas cerrar el formulario y descartar los cambios?',
	},
	sesion: {
		cerrar: '¿Confirmas cerrar sesión?',
	},
};

function getByPath(obj, path) {
	return path.split('.').reduce((acc, key) => (acc && acc[key] != null ? acc[key] : undefined), obj);
}

export function getText(key, params = {}) {
	const template = getByPath(messages, key);
	if (!template || typeof template !== 'string') return '';
	return template.replace(/\{(\w+)\}/g, (_, k) => (params[k] != null ? String(params[k]) : ''));
}
