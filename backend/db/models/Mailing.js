'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
	class Mailing extends Model {
		static associate(models) {
			this.belongsTo(models.Lista, {
				foreignKey: 'lista_id',
				as: 'lista',
				onDelete: 'RESTRICT',
				onUpdate: 'RESTRICT',
			});
			this.belongsTo(models.Segmento, {
				foreignKey: 'segmento_id',
				as: 'segmento',
				onDelete: 'RESTRICT',
				onUpdate: 'RESTRICT',
			});
			this.belongsTo(models.Plantilla, {
				foreignKey: 'plantilla_id',
				as: 'plantilla',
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
			this.hasMany(models.Envio, {
				foreignKey: 'mailing_id',
				as: 'envio',
			});
		}
	}
	Mailing.init(
		{
			nombre: { type: DataTypes.STRING },
			descripcion: { type: DataTypes.STRING },
			estado_mailing_id: { type: DataTypes.INTEGER },
			fecha_envio: { type: DataTypes.DATE },
			fecha_inicio: { type: DataTypes.DATE },
			fecha_termino: { type: DataTypes.DATE },
			fecha_cancelacion: { type: DataTypes.DATE },
			remitente_email: { type: DataTypes.STRING },
			remitente_nombre: { type: DataTypes.STRING },
			tipo_audiencia_id: { type: DataTypes.INTEGER },
			lista_id: { type: DataTypes.INTEGER },
			segmento_id: { type: DataTypes.INTEGER },
			adjuntos: { type: DataTypes.JSON },
			asunto: { type: DataTypes.STRING },
			precabecera: { type: DataTypes.STRING },
			plantilla_id: { type: DataTypes.INTEGER },
			cuerpo: { type: DataTypes.TEXT('long') },
			plantilla_aws: { type: DataTypes.STRING },
			total: { type: DataTypes.INTEGER },
			abiertos: { type: DataTypes.DOUBLE },
			cliqueados: { type: DataTypes.DOUBLE },
			usuario_creacion_id: { type: DataTypes.INTEGER },
			cuenta_id: { type: DataTypes.INTEGER },
		},
		{
			sequelize,
			tableName: 'mailing',
			paranoid: true,
			defaultScope: { attributes: { exclude: ['deletedAt'] } },
			indexes: [{ fields: ['cuenta_id', 'id'] }, { fields: ['cuenta_id', 'deletedAt'] }],
		},
	);
	return Mailing;
};
