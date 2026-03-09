'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
	class Suscripcion extends Model {
		static associate(models) {
			this.belongsTo(models.Destinatario, {
				foreignKey: 'destinatario_id',
				as: 'destinatario',
				onDelete: 'RESTRICT',
				onUpdate: 'RESTRICT',
			});
			this.belongsTo(models.Lista, {
				foreignKey: 'lista_id',
				as: 'lista',
				onDelete: 'RESTRICT',
				onUpdate: 'RESTRICT',
			});
			this.belongsTo(models.Cuenta, {
				foreignKey: 'cuenta_id',
				as: 'cuenta',
				onDelete: 'RESTRICT',
				onUpdate: 'RESTRICT',
			});
		}
	}
	Suscripcion.init(
		{
			destinatario_id: { type: DataTypes.INTEGER },
			tipo_suscripcion_id: { type: DataTypes.INTEGER },
			lista_id: { type: DataTypes.INTEGER },
			motivo_id: { type: DataTypes.INTEGER },
			cuenta_id: { type: DataTypes.INTEGER },
		},
		{
			sequelize,
			tableName: 'suscripcion',
			paranoid: true,
			defaultScope: { attributes: { exclude: ['deletedAt'] } },
			indexes: [
				{ fields: ['cuenta_id', 'id'] },
				{ fields: ['cuenta_id', 'deletedAt'] },
			],
		}
	);
	return Suscripcion;
};
