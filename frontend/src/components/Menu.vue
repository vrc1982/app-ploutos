<template>
	<el-menu :router="true" :default-active="path" :collapse="!showSession" @select="emit('select')">
		<el-menu-item index="/dashboard">
			<el-icon class="icon" :size="26"><Glance24Filled /></el-icon>
			<template #title>Dashboard</template>
		</el-menu-item>
		<el-menu-item v-if="store.state.user.perfil.mailings" index="/mailings">
			<el-icon class="icon" :size="26"><Mail24Filled /></el-icon>
			<template #title>Mailings</template>
		</el-menu-item>
		<el-menu-item v-if="store.state.user.perfil.plantillas" index="/plantillas">
			<el-icon class="icon" :size="26"><MailTemplate24Filled /></el-icon>
			<template #title>Plantillas</template>
		</el-menu-item>

		<el-divider v-if="store.state.user.perfil.destinatarios || store.state.user.perfil.listas" style="margin: 10px 0" />

		<el-menu-item v-if="store.state.user.perfil.destinatarios" index="/destinatarios">
			<el-icon class="icon" :size="26"><People24Filled /></el-icon>
			<template #title>Destinatarios</template>
		</el-menu-item>
		<el-menu-item v-if="store.state.user.perfil.listas" index="/listas">
			<el-icon class="icon" :size="26"><TextBulletListSquare24Filled /></el-icon>
			<template #title>Listas</template>
		</el-menu-item>
		<el-menu-item v-if="store.state.user.perfil.segmentos" index="/segmentos">
			<el-icon class="icon" :size="26"><ContactCardGroup24Filled /></el-icon>
			<template #title>Segmentos</template>
		</el-menu-item>

		<el-divider v-if="store.state.user.perfil.reportes" style="margin: 10px 0" />

		<el-sub-menu v-if="store.state.user.perfil.reportes" index="/reportes">
			<template #title>
				<el-icon class="icon" :size="26"><ChartMultiple24Filled /></el-icon>
				<span>Reportes</span>
			</template>
			<template v-if="!showSession">
				<el-menu-item-group>
					<template #title><span>Reportes</span></template>
					<el-menu-item index="/reportes/envios">
						<el-icon :size="14"><ChevronRight24Regular /></el-icon>
						<template #title>Reporte de envíos</template>
					</el-menu-item>
					<el-menu-item index="/reportes/eventos">
						<el-icon :size="14"><ChevronRight24Regular /></el-icon>
						<template #title>Reporte de eventos</template>
					</el-menu-item>
				</el-menu-item-group>
			</template>
			<template v-else>
				<el-menu-item index="/reportes/envios">
					<el-icon :size="14"><ChevronRight24Regular /></el-icon>
					<template #title>Reporte de envíos</template>
				</el-menu-item>
				<el-menu-item index="/reportes/eventos">
					<el-icon :size="14"><ChevronRight24Regular /></el-icon>
					<template #title>Reporte de eventos</template>
				</el-menu-item>
			</template>
		</el-sub-menu>

		<el-divider v-if="showSession" style="margin: 10px 0" />

		<MenuSession v-if="showSession" :fromMenu="true" />
	</el-menu>
</template>

<script setup>
	import { computed } from 'vue';
	import { useStore } from 'vuex';
	import { useRoute } from 'vue-router';
	import MenuSession from '@/components/MenuSession.vue';

	const { showSession } = defineProps(['showSession']);
	const emit = defineEmits(['select']);

	// ROUTE
	const route = useRoute();
	const path = computed(() => route.path);

	// STORE
	const store = useStore();

	import {
		ChevronRight24Regular,
		Glance24Filled,
		Mail24Filled,
		MailTemplate24Filled,
		People24Filled,
		TextBulletListSquare24Filled,
		ContactCardGroup24Filled,
		ChartMultiple24Filled,
	} from '@vicons/fluent';
</script>
