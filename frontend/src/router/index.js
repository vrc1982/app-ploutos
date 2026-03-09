import { createRouter, createWebHashHistory } from 'vue-router';

const routes = [
	{
		path: '/',
		redirect: (to) => {
			return { path: '/dashboard' };
		},
	},
	{
		path: '/dashboard',
		name: 'dashboard',
		component: () => import('@/views/Dashboard.vue'),
	},
	{
		path: '/mailings',
		name: 'mailings',
		component: () => import('@/views/Mailings.vue'),
	},
	{
		path: '/plantillas',
		name: 'plantillas',
		component: () => import('@/views/Plantillas.vue'),
	},
	{
		path: '/destinatarios',
		name: 'destinatarios',
		component: () => import('@/views/Destinatarios.vue'),
	},
	{
		path: '/listas',
		name: 'listas',
		component: () => import('@/views/Listas.vue'),
	},
	{
		path: '/segmentos',
		name: 'segmentos',
		component: () => import('@/views/Segmentos.vue'),
	},
	{
		path: '/reportes/eventos',
		name: 'reportes-eventos',
		component: () => import('@/views/ReporteEventos.vue'),
	},
	{
		path: '/reportes/envios',
		name: 'reportes-envios',
		component: () => import('@/views/ReporteEnvios.vue'),
	},
	{
		path: '/usuarios',
		name: 'usuarios',
		component: () => import('@/views/Usuarios.vue'),
	},
	{
		path: '/perfiles',
		name: 'perfiles',
		component: () => import('@/views/Perfiles.vue'),
	},
	{
		path: '/cuentas',
		name: 'cuentas',
		component: () => import('@/views/Cuentas.vue'),
	},
];

const router = createRouter({
	history: createWebHashHistory(),
	routes,
});

/*
router.beforeEach((to, from, next) => {
	// Verificar que la ruta tenga nombre
	if (!to.name) {
		next(false);
		return;
	}

	// Verificar acceso a cuentas (solo para usuarios master)
	if (to.name === 'cuentas' && !user.master) {
		next(false);
		return;
	}

	// Verificar permisos de perfil o permitir dashboard
	if (user.perfil[to.name.split('-')[0]] || to.name === 'dashboard' || to.name === 'cuentas') {
		next();
	} else {
		next(false);
	}
});
*/

export default router;
