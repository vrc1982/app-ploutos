'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
	class Envio extends Model {
		static associate(models) {
			this.belongsTo(models.Mailing, {
				foreignKey: 'mailing_id',
				as: 'mailing',
				onDelete: 'RESTRICT',
				onUpdate: 'RESTRICT',
			});
			this.belongsTo(models.Lista, {
				foreignKey: 'lista_id',
				as: 'lista',
				onDelete: 'RESTRICT',
				onUpdate: 'RESTRICT',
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
	Envio.init(
		{
			mailing_id: { type: DataTypes.INTEGER },
			mailing_nombre: { type: DataTypes.STRING },
			lista_id: { type: DataTypes.INTEGER },
			lista_nombre: { type: DataTypes.STRING },
			destinatario_id: { type: DataTypes.INTEGER },
			destinatario_email: { type: DataTypes.STRING },
			estado_envio_id: { type: DataTypes.INTEGER },
			dominio: { type: DataTypes.STRING },
			enviado: { type: DataTypes.BOOLEAN },
			retrasado: { type: DataTypes.BOOLEAN },
			entregado: { type: DataTypes.BOOLEAN },
			abierto: { type: DataTypes.BOOLEAN },
			rebotado: { type: DataTypes.BOOLEAN },
			cliqueado: { type: DataTypes.BOOLEAN },
			spam: { type: DataTypes.BOOLEAN },
			rechazado: { type: DataTypes.BOOLEAN },
			error_renderizado: { type: DataTypes.BOOLEAN },

			baja: { type: DataTypes.BOOLEAN },
			desuscrito: { type: DataTypes.BOOLEAN },
			invalido: { type: DataTypes.BOOLEAN },
			respondido: { type: DataTypes.BOOLEAN },

			prueba: { type: DataTypes.BOOLEAN },
			fecha_envio: { type: DataTypes.DATE },
			mensaje: { type: DataTypes.TEXT },
			identificador: { type: DataTypes.STRING },
			respuesta: { type: DataTypes.JSON },
			data: { type: DataTypes.JSON },
			message_id: { type: DataTypes.STRING },
			usuario_creacion_id: { type: DataTypes.INTEGER },
			usuario_creacion_nombre_apellido: { type: DataTypes.STRING },
			cuenta_id: { type: DataTypes.INTEGER },
		},
		{
			sequelize,
			tableName: 'envio',
			paranoid: true,
			defaultScope: { attributes: { exclude: ['deletedAt'] } },
			indexes: [
				{ fields: ['cuenta_id', 'id'] },
				{ fields: ['cuenta_id', 'deletedAt'] },
				{ fields: ['cuenta_id', 'destinatario_email', 'id'] },
				{ fields: ['cuenta_id', 'dominio', 'id'] },
				{ fields: ['cuenta_id', 'prueba', 'id'] },
				{ fields: ['cuenta_id', 'fecha_envio', 'id'] },
			],
		}
	);
	return Envio;
};
