<template>
	<el-container>
		<el-header>
			<el-icon class="lines" :size="20" @click="drawer = true">
				<LineHorizontal320Filled />
			</el-icon>
			<img :src="logoSrc" class="logo" />
			<div class="space"></div>
			<el-switch v-model="isDark" :active-action-icon="WeatherMoon16Filled" :inactive-action-icon="WeatherSunny16Filled" inline-prompt />
			<el-menu :router="true" :default-active="path" :ellipsis="false" mode="horizontal">
				<MenuSession />
			</el-menu>
		</el-header>
		<el-container>
			<el-aside>
				<el-scrollbar>
					<Menu />
				</el-scrollbar>
			</el-aside>
			<el-main>
				<router-view v-slot="{ Component }">
					<keep-alive>
						<component :is="Component" />
					</keep-alive>
				</router-view>
			</el-main>
		</el-container>
		<el-footer>
			<el-text>
				Comunica&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&bull;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Conecta&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&bull;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Crece
			</el-text>
		</el-footer>
	</el-container>

	<el-drawer v-model="drawer" direction="ltr" :with-header="false">
		<el-scrollbar>
			<Menu :showSession="true" @select="drawer = false" />
		</el-scrollbar>
	</el-drawer>

	<Contrasena ref="ContrasenaRef"></Contrasena>
</template>

<script setup>
	import { computed, ref, provide } from 'vue';
	import { useStore } from 'vuex';
	import { useRoute } from 'vue-router';
	import { ElLoading } from 'element-plus';
	import { useDark, useWindowSize } from '@vueuse/core';
	import { confirm } from '@/utils/confirm';
	import { getText } from '@/utils/textTemplates';
	import { WeatherSunny16Filled, WeatherMoon16Filled, LineHorizontal320Filled } from '@vicons/fluent';

	import Contrasena from '@/views/Contrasena.vue';
	import Menu from '@/components/Menu.vue';
	import MenuSession from '@/components/MenuSession.vue';

	// IMPORTAR IMÁGENES
	import logoDark from '@/assets/svg/sentauro2.svg';
	import logoLight from '@/assets/svg/sentauro1.svg';

	// REFS
	const drawer = ref(false);
	const ContrasenaRef = ref(null);

	// ISDARK & PATH
	const isDark = useDark();
	const route = useRoute();
	const path = computed(() => route.path);

	// LOGO SEGÚN TEMA
	const logoSrc = computed(() => (isDark.value ? logoDark : logoLight));

	// VIWEPORT
	const store = useStore();
	const { width } = useWindowSize();
	store.state.viewport.width = width;

	// CAMBIAR CONTRASEÑA
	const cambiarContrasena = () => {
		ContrasenaRef.value.actions.create();
	};

	// CERRAR SESION
	const cerrarSesion = () => {
		confirm(getText('sesion.cerrar'), async () => {
			ElLoading.service();

			await fetch('/logout', {
				method: 'post',
			});

			window.location = '/';
		});
	};

	// PROVIDE HACIA MENU Y MENU SESSION
	provide('cambiarContrasena', cambiarContrasena);
	provide('cerrarSesion', cerrarSesion);
</script>

<style scoped>
	.logo {
		height: 24px;
		width: auto;
		display: block;
	}
</style>
