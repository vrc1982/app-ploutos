'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
	class Destinatario_tag extends Model {
		static associate(models) {
			this.belongsTo(models.Destinatario, {
				foreignKey: 'destinatario_id',
				as: 'destinatario',
				onDelete: 'CASCADE',
				onUpdate: 'CASCADE',
			});
		}
	}
	Destinatario_tag.init(
		{
			destinatario_id: { type: DataTypes.INTEGER },
			nombre: { type: DataTypes.STRING },
			cuenta_id: { type: DataTypes.INTEGER },
		},
		{
			sequelize,
			tableName: 'destinatario_tag',
			paranoid: true,
			defaultScope: { attributes: { exclude: ['deletedAt'] } },
			indexes: [{ fields: ['cuenta_id', 'destinatario_id'] }, { fields: ['cuenta_id', 'deletedAt'] }, { unique: true, fields: ['nombre', 'destinatario_id', 'cuenta_id'] }],
		},
	);
	return Destinatario_tag;
};
