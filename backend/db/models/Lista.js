'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
	class Lista extends Model {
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
	Lista.init(
		{
			nombre: { type: DataTypes.STRING },
			descripcion: { type: DataTypes.STRING },
			cabeceras: { type: DataTypes.JSON },
			campos: { type: DataTypes.JSON },
			total: { type: DataTypes.INTEGER },
			usuario_creacion_id: { type: DataTypes.INTEGER },
			cuenta_id: { type: DataTypes.INTEGER },
		},
		{
			sequelize,
			tableName: 'lista',
			paranoid: true,
			defaultScope: { attributes: { exclude: ['deletedAt'] } },
			indexes: [
				{ fields: ['cuenta_id', 'nombre'] },
				{ fields: ['cuenta_id', 'deletedAt'] }
			],
		}
	);
	return Lista;
};
