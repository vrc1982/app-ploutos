const { Usuario, Cliente } = require('@root/db/models');

module.exports = {
	async authentication(req, res, next) {
		if (req.isAuthenticated()) {
			next();
		} else {
			res.status(403).send({ message: 'Permiso denegado' });
		}
	},
};
