import { createStore } from 'vuex';

import usuario from './usuario';
import cliente from './cliente';
import contrasena from './contrasena';

export default createStore({
	state: {
		user: user,
		viewport: {
			width: 0,
		},
	},
	getters: {
		tablePagerCount(state) {
			return state.viewport.width < 600 ? 7 : 11;
		},
		tableOptionsWidth(state) {
			return state.viewport.width < 600 ? 120 : 150;
		},
	},
	mutations: {
		setUser(state, data) {
			state.user.nombre = data.nombre;
			state.user.apellido = data.apellido;
		},
	},
	actions: {
		async closeSessionUsuario(context, params) {
			if (context.state.user.id == params.id) {
				await fetch('/logout', {
					method: 'post',
				});
				window.location = '/';
			}
		},
		async closeSessionCliente(context, params) {
			if (context.state.user.cliente.id == params.id) {
				await fetch('/logout', {
					method: 'post',
				});
				window.location = '/';
			}
		},
		async reload(context, params) {
			if (context.state.user.id == params.id) window.location.reload();
		},
		async refreshUser(context, params) {
			if (context.state.user.id == params.id) {
				let res = await fetch('/api/usuario/' + params.id);
				if (res.status === 200) {
					res = await res.json();
					context.commit('setUser', res.data);
				} else {
					res = await res.json();
					console.error(res);
				}
			}
		},
	},
	modules: {
		usuario,
		cliente,
		contrasena,
	},
});
