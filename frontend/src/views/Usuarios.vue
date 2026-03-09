<template>
	<Module :config="config" />
</template>

<script setup>
	import { reactive, computed } from 'vue';
	import { useStore } from 'vuex';
	import Module from '@/components/Module';

	const store = useStore();
	const state = store.state['usuario'];

	const config = reactive({
		name: 'usuario',
		singular: 'usuario',
		plural: 'usuarios',
		title: 'Administra las cuentas de usuarios, sus perfiles y niveles de acceso',
		identification: (data) => data.razon_social,
		table: {
			size: 'large',
			columns: [
				{
					prop: 'razon_social',
					label: 'Razón social',
					minWidth: 200,
				},
			],
		},
		form: {
			tabs: computed(() => [
				{
					label: 'Información',
					items: [{ prop: 'razon_social', type: 'input', label: 'Razón social', placeholder: 'Ingresa razón social', disabled: state.form.id ? true : false }],
				},
			]),
			rules: {
				razon_social: {
					required: true,
					message: 'Ingresa razón social',
				},
			},
		},
	});
</script>
