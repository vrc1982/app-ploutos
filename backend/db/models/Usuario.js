'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
	class Usuario extends Model {
		static associate(models) {
			this.belongsTo(models.Perfil, {
				foreignKey: 'perfil_id',
				as: 'perfil',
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
	Usuario.init(
		{
			nombre: { type: DataTypes.STRING },
			apellido: { type: DataTypes.STRING },
			perfil_id: { type: DataTypes.INTEGER },
			email: { type: DataTypes.STRING },
			usuario: { type: DataTypes.STRING },
			clave: { type: DataTypes.STRING },
			smtp_email: { type: DataTypes.STRING },
			administrador: { type: DataTypes.BOOLEAN },
			activo: { type: DataTypes.BOOLEAN },
			master: { type: DataTypes.BOOLEAN },
			terminos: { type: DataTypes.BOOLEAN },
			enviados: { type: DataTypes.INTEGER },
			abiertos: { type: DataTypes.INTEGER },
			cliqueados: { type: DataTypes.INTEGER },
			rebotados: { type: DataTypes.INTEGER },
			spam: { type: DataTypes.INTEGER },
			cuenta_id: { type: DataTypes.INTEGER },
		},
		{
			sequelize,
			tableName: 'usuario',
			paranoid: true,
			defaultScope: { attributes: { exclude: ['deletedAt'] } },
			indexes: [
				{ fields: ['cuenta_id', 'id'] },
				{ fields: ['cuenta_id', 'deletedAt'] },
			],
		}
	);
	return Usuario;
};
