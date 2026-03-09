'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
	class Lista_destinatario extends Model {
		static associate(models) {
			this.belongsTo(models.Lista, {
				foreignKey: 'lista_id',
				as: 'lista',
				onDelete: 'CASCADE',
				onUpdate: 'CASCADE',
			});
			this.belongsTo(models.Destinatario, {
				foreignKey: 'destinatario_id',
				as: 'destinatario',
				onDelete: 'RESTRICT',
				onUpdate: 'RESTRICT',
			});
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
	Lista_destinatario.init(
		{
			lista_id: { type: DataTypes.INTEGER },
			destinatario_id: { type: DataTypes.INTEGER },
			data: { type: DataTypes.JSON },
			usuario_creacion_id: { type: DataTypes.INTEGER },
			cuenta_id: { type: DataTypes.INTEGER },
		},
		{
			sequelize,
			tableName: 'lista_destinatario',
			paranoid: true,
			defaultScope: { attributes: { exclude: ['deletedAt'] } },
			indexes: [
				{ fields: ['cuenta_id', 'lista_id'] },
				{ fields: ['cuenta_id', 'destinatario_id'] },
				{ fields: ['cuenta_id', 'deletedAt'] }
			],
		}
	);
	return Lista_destinatario;
};
