'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
	class Evento extends Model {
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
			this.belongsTo(models.Envio, {
				foreignKey: 'envio_id',
				as: 'envio',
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
	Evento.init(
		{
			mailing_id: { type: DataTypes.INTEGER },
			mailing_nombre: { type: DataTypes.STRING },
			lista_id: { type: DataTypes.INTEGER },
			lista_nombre: { type: DataTypes.STRING },
			destinatario_id: { type: DataTypes.INTEGER },
			destinatario_email: { type: DataTypes.STRING },
			envio_id: { type: DataTypes.INTEGER },
			evento: { type: DataTypes.STRING },
			tipo: { type: DataTypes.STRING },
			fecha_evento: { type: DataTypes.DATE },
			user_agent: { type: DataTypes.STRING(500) },
			ip_address: { type: DataTypes.STRING },
			link: { type: DataTypes.STRING(1300) },
			diagnostic_code: { type: DataTypes.TEXT },
			prueba: { type: DataTypes.BOOLEAN },
			enviado: { type: DataTypes.BOOLEAN },
			usuario_creacion_id: { type: DataTypes.INTEGER },
			usuario_creacion_nombre_apellido: { type: DataTypes.STRING },
			cuenta_id: { type: DataTypes.INTEGER },
		},
		{
			sequelize,
			tableName: 'evento',
			paranoid: true,
			defaultScope: { attributes: { exclude: ['deletedAt'] } },
			indexes: [
				{ fields: ['cuenta_id', 'id'] },
				{ fields: ['cuenta_id', 'deletedAt'] },
				{ fields: ['cuenta_id', 'destinatario_email', 'id'] },
				{ fields: ['cuenta_id', 'fecha_evento', 'id'] },
				{ fields: ['cuenta_id', 'ip_address', 'id'] },
			],
		}
	);
	return Evento;
};
