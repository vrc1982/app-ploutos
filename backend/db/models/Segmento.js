'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
	class Segmento extends Model {
		static associate(models) {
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
	Segmento.init(
		{
			nombre: { type: DataTypes.STRING },
			descripcion: { type: DataTypes.STRING },
			fuente_id: { type: DataTypes.INTEGER },
			lista_id: { type: DataTypes.INTEGER },
			logica_id: { type: DataTypes.INTEGER },
			reglas: { type: DataTypes.JSON },
			cuenta_id: { type: DataTypes.INTEGER },
		},
		{
			sequelize,
			tableName: 'segmento',
			paranoid: true,
			defaultScope: { attributes: { exclude: ['deletedAt'] } },
			indexes: [{ fields: ['cuenta_id', 'nombre'] }, { fields: ['cuenta_id', 'deletedAt'] }],
		},
	);
	return Segmento;
};
