'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
	class Perfil extends Model {
		static associate(models) {
			this.belongsTo(models.Cuenta, {
				foreignKey: 'cuenta_id',
				as: 'cuenta',
				onDelete: 'RESTRICT',
				onUpdate: 'RESTRICT',
			});
		}
	}
	Perfil.init(
		{
			nombre: { type: DataTypes.STRING },
			mailings: { type: DataTypes.BOOLEAN },
			plantillas: { type: DataTypes.BOOLEAN },
			destinatarios: { type: DataTypes.BOOLEAN },
			listas: { type: DataTypes.BOOLEAN },
			segmentos: { type: DataTypes.BOOLEAN },
			usuarios: { type: DataTypes.BOOLEAN },
			perfiles: { type: DataTypes.BOOLEAN },
			reportes: { type: DataTypes.BOOLEAN },
			cuenta_id: { type: DataTypes.INTEGER },
		},
		{
			sequelize,
			tableName: 'perfil',
			paranoid: true,
			defaultScope: { attributes: { exclude: ['deletedAt'] } },
			indexes: [
				{ fields: ['cuenta_id', 'nombre'] },
				{ fields: ['cuenta_id', 'deletedAt'] }
			],
		}
	);
	return Perfil;
};
