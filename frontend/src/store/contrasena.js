import module from './module';

export default module({
	name: 'contrasena',
	state: {
		form: {
			clave_actual: '',
			clave_nueva: '',
			clave_nueva2: '',
		},
		list: false,
	},
});
