'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
	class Automatizacion extends Model {
		static associate(models) {
			this.belongsTo(models.Segmento, {
				foreignKey: 'segmento_id',
				as: 'segmento',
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
	Automatizacion.init(
		{
			nombre: { type: DataTypes.STRING },
			descripcion: { type: DataTypes.STRING },
			segmento_id: { type: DataTypes.INTEGER },
			disparador_id: { type: DataTypes.INTEGER },
			disparador_config: { type: DataTypes.JSON },
			cuenta_id: { type: DataTypes.INTEGER },
			activa: { type: DataTypes.BOOLEAN },
		},
		{
			sequelize,
			tableName: 'automatizacion',
			paranoid: true,
			defaultScope: { attributes: { exclude: ['deletedAt'] } },
			indexes: [{ fields: ['cuenta_id', 'nombre'] }, { fields: ['cuenta_id', 'deletedAt'] }],
		},
	);
	return Automatizacion;
};
