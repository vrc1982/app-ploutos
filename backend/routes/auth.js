// EXPRESS
const express = require('express');
const router = express.Router();

// MODELS
const { Usuario, Perfil, Cuenta } = require('@root/db/models');

// LIBS
const path = require('path');
const bcrypt = require('bcrypt');

// PASSPORT
const passport = require('passport');
const LocalStrategy = require('passport-local');

// UTILS
const utils_db = require('@root/utils/db');

// DATA
const DATA = require('@root/data');

require('dotenv').config({ path: path.join(__dirname, '../', '.env') });

passport.use(
	new LocalStrategy(async function verify(username, password, cb) {
		try {
			const usuario = await Usuario.findOne({
				raw: true,
				logging: false,
				attributes: ['id', 'clave'],
				where: {
					usuario: username,
					activo: 1,
				},
			});

			if (usuario) {
				bcrypt.compare(password, usuario.clave, async (err, ok) => {
					if (ok) {
						return cb(null, {
							id: usuario.id,
						});
					} else {
						return cb('La contraseña no es correcta');
					}
				});
			} else {
				return cb('La contraseña no es correcta');
			}
		} catch (error) {
			console.error('CATCH ERROR: ', error);
			return cb(utils_db.get_error(error));
		}
	}),
);

passport.serializeUser(function (user, cb) {
	process.nextTick(function () {
		cb(null, user);
	});
});

passport.deserializeUser(async function (user, cb) {
	const usuario = await Usuario.findOne({
		raw: true,
		logging: false,
		nest: true,
		attributes: ['nombre'],
		include: [
			{
				model: Cliente,
				attributes: ['id', 'razon_social'],
				as: 'cliente',
			},
		],
		where: { id: user.id },
	});

	// Asignar datos del usuario
	user.nombre = usuario.nombre;
	user.cliente = usuario.cliente;

	// DATA
	user.data = DATA;

	return cb(null, user);
});

router.get('/', async function (req, res, next) {
	if (req.isAuthenticated()) {
		res.render('index', {
			user: JSON.stringify(req.user),
		});
	} else {
		res.render('login');
	}
});

router.post('/login', function (req, res, next) {
	passport.authenticate('local', function (error, user) {
		if (error) {
			res.status(500).send({ error });
		} else {
			if (req.headers['content-type'].startsWith('multipart/form-data')) {
				req.login(user, function () {
					res.status(200).send(user);
				});
			} else {
				res.status(200).send(user);
			}
		}
	})(req, res, next);
});

router.post('/logout', function (req, res, next) {
	req.logout(function (error) {
		if (error) return next(error);

		res.sendStatus(200);
	});
});

module.exports = router;
