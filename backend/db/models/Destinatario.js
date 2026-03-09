'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
	class Destinatario extends Model {
		static associate(models) {
			this.hasMany(models.Suscripcion, {
				foreignKey: 'destinatario_id',
				as: 'suscripciones',
			});
			this.belongsTo(models.Cuenta, {
				foreignKey: 'cuenta_id',
				as: 'cuenta',
				onDelete: 'RESTRICT',
				onUpdate: 'RESTRICT',
			});
			this.hasMany(models.Destinatario_tag, {
				foreignKey: 'destinatario_id',
				as: 'tags',
			});
		}
	}
	Destinatario.init(
		{
			email: {
				type: DataTypes.STRING,
				unique: true,
			},
			nombre: { type: DataTypes.STRING },
			apellido: { type: DataTypes.STRING },
			fecha_nacimiento: { type: DataTypes.DATEONLY },
			suscrito: { type: DataTypes.BOOLEAN },
			motivo_id: { type: DataTypes.INTEGER },
			valido: { type: DataTypes.BOOLEAN },
			cuenta_id: { type: DataTypes.INTEGER },
		},
		{
			sequelize,
			tableName: 'destinatario',
			paranoid: true,
			defaultScope: { attributes: { exclude: ['deletedAt'] } },
			indexes: [{ fields: ['cuenta_id', 'id'] }, { fields: ['cuenta_id', 'deletedAt'] }],
		},
	);
	return Destinatario;
};
