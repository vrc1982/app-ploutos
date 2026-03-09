const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../', '.env') });

module.exports = {
	local: {
		username: process.env.DB_USER,
		password: process.env.DB_PASS,
		database: process.env.DB_NAME + '_dev',
		host: process.env.DB_HOST,
		dialect: 'mysql',
		timezone: '+00:00',
		port: process.env.DB_PORT,
	},
	development: {
		username: process.env.DB_USER,
		password: process.env.DB_PASS,
		database: process.env.DB_NAME + '_dev',
		host: process.env.DB_HOST,
		dialect: 'mysql',
		timezone: '+00:00',
		port: process.env.DB_PORT,
	},
	production: {
		username: process.env.DB_USER,
		password: process.env.DB_PASS,
		database: process.env.DB_NAME + '_prod',
		host: process.env.DB_HOST,
		dialect: 'mysql',
		timezone: '+00:00',
		port: process.env.DB_PORT,
	},
};
