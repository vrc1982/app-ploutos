<template>
	<Module :config="config" />
</template>

<script setup>
	import { reactive, computed } from 'vue';
	import Module from '@/components/Module';

	const config = reactive({
		name: 'cliente',
		singular: 'cliente',
		plural: 'clientes',
		title: 'Administra los clientes',
		identification: (data) => [data.nombre, data.apellido].join(' ').trim(),
		table: {
			size: 'large',
			columns: [
				{
					prop: 'nombre',
					label: 'Nombre',
					minWidth: 200,
				},
			],
		},
		form: {
			tabs: [
				{
					label: 'Información del cliente',
					collapse: [
						{
							title: '<h3>Identificación</h3>',
							items: [{ prop: 'nombre', type: 'input', label: 'Nombre', placeholder: 'Ingresa nombre' }],
						},
					],
				},
			],
			rules: {
				nombre: {
					required: true,
					message: 'Ingresa nombre',
				},
			},
		},
	});
</script>
