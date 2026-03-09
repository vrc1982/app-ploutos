'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
	class Plantilla extends Model {
		static associate(models) {
			this.belongsTo(models.Usuario, {
				foreignKey: 'usuario_creacion_id',
				as: 'usuario_creacion',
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
	Plantilla.init(
		{
			nombre: { type: DataTypes.STRING },
			cuerpo: { type: DataTypes.TEXT('long') },
			tipo_plantilla_id: { type: DataTypes.INTEGER },
			usuario_creacion_id: { type: DataTypes.INTEGER },
			cuenta_id: { type: DataTypes.INTEGER },
		},
		{
			sequelize,
			tableName: 'plantilla',
			paranoid: true,
			defaultScope: { attributes: { exclude: ['deletedAt'] } },
			indexes: [
				{ fields: ['cuenta_id', 'nombre'] },
				{ fields: ['cuenta_id', 'deletedAt'] }
			],
		}
	);
	return Plantilla;
};
