'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
	class Cuenta extends Model {
		static associate(models) {}
	}
	Cuenta.init(
		{
			nombre: { type: DataTypes.STRING },
			fecha_inicio: { type: DataTypes.DATEONLY },
			activa: { type: DataTypes.BOOLEAN },
			plan: { type: DataTypes.STRING },
			cuota: { type: DataTypes.INTEGER },
			remitentes: { type: DataTypes.JSON },
			velocidad: { type: DataTypes.INTEGER },
			adjuntos: { type: DataTypes.BOOLEAN },
			pie_pagina: { type: DataTypes.BOOLEAN },
			punto_enlace: { type: DataTypes.STRING },
			cuentas_ses: { type: DataTypes.JSON },
			limpieza_rebotados: { type: DataTypes.BOOLEAN },
			limpieza_no_abiertos: { type: DataTypes.BOOLEAN },
		},
		{
			sequelize,
			tableName: 'cuenta',
			paranoid: true,
			defaultScope: { attributes: { exclude: ['deletedAt'] } },
			indexes: [{ fields: ['nombre'] }, { fields: ['deletedAt'] }],
		}
	);
	return Cuenta;
};
