<template>
	<Module :config="config" />
</template>

<script setup>
	import { reactive } from 'vue';
	import { useStore } from 'vuex';
	import Module from '@/components/Module';

	const store = useStore();
	const state = store.state['contrasena'];

	// VALIDATE CLAVE
	const validateClave = (rule, value, callback) => {
		if (state.form.clave_nueva != state.form.clave_nueva2) {
			callback(new Error('Confirmación de contraseña nueva no coincide'));
		} else {
			callback();
		}
	};

	const config = reactive({
		name: 'contrasena',
		form: {
			title: 'Configuración',
			tabs: [
				{
					label: 'Cambiar contraseña',
					items: [
						{ prop: 'clave_actual', type: 'input', subType: 'password', label: 'Contraseña actual', placeholder: 'Ingresa contraseña actual' },
						{ prop: 'clave_nueva', type: 'input', subType: 'password', label: 'Contraseña nueva', placeholder: 'Ingresa contraseña nueva' },
						{ prop: 'clave_nueva2', type: 'input', subType: 'password', label: 'Confirma contraseña', placeholder: 'Confirma contraseña' },
					],
				},
			],
			rules: {
				clave_actual: [
					{
						required: true,
						message: 'Ingresa contraseña actual',
					},
				],
				clave_nueva: [
					{
						required: true,
						message: 'Ingresa contraseña nueva',
					},
					{
						min: 6,
						message: 'Contraseña debe tener al menos 6 caracteres',
					},
				],
				clave_nueva2: [
					{
						required: true,
						message: 'Confirma contraseña nueva',
					},
					{ validator: validateClave },
				],
			},
		},
	});

	// EXPOSE
	defineExpose(config);
</script>
