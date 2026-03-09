// EXPRESS
const express = require('express');
const app = express();

// LIBS
const path = require('path');
require('module-alias/register');

// GLOBALS
const globals = require('@root/globals');
globals.basePath = __dirname;
app.use(async function (req, res, next) {
	const protocol = req.headers['x-forwarded-proto'] || req.protocol;
	const host = req.headers['x-forwarded-host'] || req.headers.host;

	globals.baseUrl = `${protocol}://${host}`;
	next();
});

require('dotenv').config({ path: path.join(globals.basePath, '.env') });
app.set('trust proxy', 1);
app.set('views', [path.join(globals.basePath, '../frontend/dist'), path.join(globals.basePath, 'views')]);
app.set('view engine', 'ejs');

// CONFIG
app.use(express.text({ limit: '1gb' }));
app.use(express.json({ limit: '1gb' }));
app.use(express.urlencoded({ extended: false, limit: '1gb' }));

// STATIC
app.use(express.static(path.join(globals.basePath, '../frontend/dist'), { index: false }));

// COOKIE PARSER
const cookieParser = require('cookie-parser');
app.use(cookieParser());

// LOGGER
const logger = require('morgan');
app.use(logger('dev'));

// MULTER
const multer = require('multer');
app.use(multer().any());

// SESSION
const session = require('express-session');
const MySQLStore = require('express-mysql-session')(session);
const env = process.env.NODE_ENV || 'local';
const config = require('./db/config/config.js')[env];
const sessionStore = new MySQLStore({
	host: config.host,
	port: config.port,
	user: config.username,
	password: config.password,
	database: config.database,
});
app.use(
	session({
		store: sessionStore,
		secret: process.env.SECRET,
		resave: false,
		saveUninitialized: false,
		cookie: {
			secure: env === 'local' ? false : true,
			sameSite: 'strict',
		},
	}),
);

// PASSPORT
const passport = require('passport');
app.use(passport.authenticate('session'));

// ROUTES
const routes = require(path.join(globals.basePath, 'routes'));
app.use(routes);

// SEQUELIZE
const { sequelize } = require(path.join(globals.basePath, 'db/models'));
// sequelize.sync({ alter: true });

// INIT
const utilsInit = require('@root/utils/init');
utilsInit.cronjobs();

// CATCH 404
app.use(function (req, res, next) {
	const createError = require('http-errors');
	next(createError(404));
});

// CATCH ERROR
app.use(function (err, req, res, next) {
	res.locals.message = err.message;
	res.locals.error = req.app.get('env') === 'development' ? err : {};
	res.status(err.status || 500);
	res.render('error');
});

module.exports = app;
