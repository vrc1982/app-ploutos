// LIBS
const bcrypt = require('bcrypt');

// MODELS
const { Usuario } = require('@root/db/models');

// UTILS
const utilsDb = require('@root/utils/db');

// DATA
const Model = Usuario;

const cambiar = async (req, res) => {
	try {
		// CLAVE ACTUAL
		const usuario = await Model.findOne({
			raw: true,
			logging: false,
			attributes: ['id', 'clave'],
			where: {
				id: req.user.id,
			},
		});

		// COMPARE
		bcrypt.compare(req.body.clave_actual, usuario.clave, async function (err, ok) {
			if (ok) {
				await Model.update({ clave: bcrypt.hashSync(req.body.clave_nueva, 10) }, { where: { id: req.user.id } });

				res.status(200).send({
					message: 'La contraseña se ha actualizado correctamente',
				});
			} else {
				res.status(500).send({
					message: 'La contraseña actual no coincide',
				});
			}
		});
	} catch (error) {
		console.error('CATCH ERROR: ', error);
		res.status(500).send({ message: utilsDb.getError(error) });
	}
};

module.exports = { cambiar };
