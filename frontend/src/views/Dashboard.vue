<template>
	<el-scrollbar>
		<div class="container1">
			<h4>Estadísticas de {{ enviados }} envíos de los últimos 30 días</h4>
			<br />
			<div class="row">
				<el-card shadow="never" class="card1">
					<el-icon size="30" color="white"><infoFilled /></el-icon>
					<div>
						<h4>Abiertos</h4>
						<p>{{ store.state.user.totales.enviados ? abiertos : 0 }}%</p>
					</div>
				</el-card>
				<el-card shadow="never" class="card2">
					<el-icon size="30" color="white"><SuccessFilled /></el-icon>
					<div>
						<h4>Cliqueados</h4>
						<p>{{ store.state.user.totales.enviados ? cliqueados : 0 }}%</p>
					</div>
				</el-card>
				<el-card shadow="never" class="card3">
					<el-icon size="30" color="white"><WarningFilled /></el-icon>
					<div>
						<h4>Rebotados</h4>
						<p>{{ store.state.user.totales.enviados ? rebotados : 0 }}%</p>
					</div>
				</el-card>
				<el-card shadow="never" class="card4">
					<el-icon size="30" color="white"><CircleCloseFilled /></el-icon>
					<div>
						<h4>Spam</h4>
						<p>{{ store.state.user.totales.enviados ? spam : 0 }}%</p>
					</div>
				</el-card>
			</div>
		</div>

		<div class="container2">
			<h4>Accesos directos</h4>
			<br />
			<div class="row">
				<el-card shadow="hover">
					<el-icon size="30"><Mail24Regular /></el-icon>
					<div>
						<h4>Mailings</h4>
						<p>Envía mailings a tus destinatarios sin complicaciones. Consulta las estadísticas en tiempo real.</p>
						<el-button size="large" class="button" type="info" plain round @click="goToMailings">Ir a mailings</el-button>
					</div>
				</el-card>
				<el-card shadow="hover">
					<el-icon size="30"><People24Regular /></el-icon>
					<div>
						<h4>Listas</h4>
						<p>Crea listas personalizadas y ordena tus contactos. Importa nuevos destinatarios desde un archivo CSV.</p>
						<el-button size="large" class="button" type="info" plain round @click="goToListas">Ir a listas</el-button>
					</div>
				</el-card>
				<el-card shadow="hover">
					<el-icon size="30"><MailTemplate24Regular /></el-icon>
					<div>
						<h4>Plantillas</h4>
						<p>Diseña plantillas únicas con un editor moderno e intuitivo. Personaliza cada detalle fácilmente.</p>
						<el-button size="large" class="button" type="info" plain round @click="goToPlantillas">Ir a plantillas</el-button>
					</div>
				</el-card>
			</div>
		</div>

		<div class="container3">
			<h4>Consejos para mejorar tus envíos</h4>
			<br />
			<div class="row">
				<el-card shadow="hover">
					<el-icon size="30"><LightbulbFilament24Regular /></el-icon>
					<div>
						<h4>Optimiza la frecuencia de envío</h4>
						<p>Encuentra el equilibrio ideal en la frecuencia de tus envíos. Evita saturar a tus destinatarios con correos constantes, pero sin permitir que te olviden realmente.</p>
					</div>
				</el-card>
				<el-card shadow="hover">
					<el-icon size="30"><LightbulbFilament24Regular /></el-icon>
					<div>
						<h4>Segmenta tu lista de suscriptores</h4>
						<p>Divide tu lista en segmentos según características demográficas, comportamientos o preferencias. Esto te permitirá enviar mensajes más personalizados y relevantes.</p>
					</div>
				</el-card>
				<el-card shadow="hover">
					<el-icon size="30"><LightbulbFilament24Regular /></el-icon>
					<div>
						<h4>Emplea un lenguaje claro y conciso</h4>
						<p>Evita mensajes confusos o demasiado extensos. Utiliza un lenguaje claro y directo para que los destinatarios entiendan rápidamente el propósito del correo.</p>
					</div>
				</el-card>
				<el-card shadow="hover">
					<el-icon size="30"><LightbulbFilament24Regular /></el-icon>
					<div>
						<h4>Cuida la calidad de tus direcciones de correo</h4>
						<p>
							Verifica regularmente la calidad de las direcciones de correo en tu lista. Las direcciones incorrectas o inexistentes pueden afectar negativamente tu tasa de
							entregabilidad.
						</p>
					</div>
				</el-card>
			</div>
		</div>
	</el-scrollbar>
</template>

<script setup>
	import { useStore } from 'vuex';
	import { InfoFilled, SuccessFilled, WarningFilled, CircleCloseFilled } from '@element-plus/icons-vue';
	import { Mail24Regular, MailTemplate24Regular, People24Regular, LightbulbFilament24Regular } from '@vicons/fluent';
	import { computed } from 'vue';
	import { useRouter } from 'vue-router';

	// STORE
	const store = useStore();
	const router = useRouter();

	// DATA
	const enviados = computed(() => store.state.user.totales.enviados?.toLocaleString());
	const abiertos = computed(() => parseFloat(((store.state.user.totales.abiertos * 100) / store.state.user.totales.enviados).toFixed(2)));
	const cliqueados = computed(() => parseFloat(((store.state.user.totales.cliqueados * 100) / store.state.user.totales.enviados).toFixed(2)));
	const rebotados = computed(() => parseFloat(((store.state.user.totales.rebotados * 100) / store.state.user.totales.enviados).toFixed(2)));
	const spam = computed(() => parseFloat(((store.state.user.totales.spam * 100) / store.state.user.totales.enviados).toFixed(2)));

	const goToMailings = () => {
		router.push({ name: 'mailings' });
	};

	const goToListas = () => {
		router.push({ name: 'listas' });
	};

	const goToPlantillas = () => {
		router.push({ name: 'plantillas' });
	};
</script>

<style scoped>
	h4 {
		font-weight: 500;
	}

	/* CARD */
	.el-card {
		border-radius: 6px;
	}
	.el-card :deep(.el-card__body) {
		display: flex;
		align-items: flex-start;
		gap: 20px;
		height: 100%;
		box-sizing: border-box;
	}
	.el-card :deep(.el-card__body) > div {
		display: flex;
		height: 100%;
		flex-direction: column;
		flex-grow: 1;
	}
	.el-card :deep(.el-card__body) > div > p {
		font-size: 14px;
		line-height: 1.5;
		flex-grow: 1;
	}
	.el-card :deep(.el-card__body) > div > .el-button {
		align-self: flex-start;
	}

	/* CONTAINER 1 */
	.container1 {
		padding: 30px;
	}
	.container1 .row {
		display: grid;
		grid-template-columns: 1fr 1fr 1fr 1fr;
		gap: 20px;
	}
	@media (max-width: 1100px) {
		.container1 .row {
			grid-template-columns: 1fr 1fr;
		}
	}
	.container1 .row .el-card :deep(.el-card__body) {
		align-items: center;
	}
	.container1 .row .el-card :deep(.el-card__body) > div > h4,
	.container1 .row .el-card :deep(.el-card__body) > div > p {
		color: var(--el-color-white);
	}
	.container1 .row .el-card :deep(.el-card__body) > div > p {
		font-size: 20px;
	}
	.container1 .row .el-card.card1 {
		border: 1px solid var(--el-color-info-light-1);
		background: var(--el-color-info-light-3);
	}
	.container1 .row .el-card.card2 {
		border: 1px solid var(--el-color-success-light-1);
		background: var(--el-color-success-light-3);
	}
	.container1 .row .el-card.card3 {
		border: 1px solid var(--el-color-warning-light-1);
		background: var(--el-color-warning-light-3);
	}
	.container1 .row .el-card.card4 {
		border: 1px solid var(--el-color-danger-light-1);
		background: var(--el-color-danger-light-3);
	}

	/* CONTAINER 2 */
	.container2 {
		padding: 30px;
	}
	.container2 .row {
		display: grid;
		grid-template-columns: 1fr 1fr 1fr;
		gap: 20px;
	}
	@media (max-width: 1100px) {
		.container2 .row {
			grid-template-columns: 1fr;
		}
	}
	.container2 .row .el-card :deep(.el-card__body) > div > p {
		margin: 10px 0;
	}
	.container2 .row .el-card :deep(.el-card__body) > i {
		color: var(--el-color-info);
	}

	/* CONTAINER 3 */
	.container3 {
		padding: 30px;
	}
	.container3 .row {
		display: grid;
		grid-template-columns: 1fr 1fr 1fr 1fr;
		gap: 20px;
	}
	@media (max-width: 1100px) {
		.container3 .row {
			grid-template-columns: 1fr 1fr;
		}
	}
	@media (max-width: 700px) {
		.container3 .row {
			grid-template-columns: 1fr;
		}
	}
	.container3 .row .el-card :deep(.el-card__body) > div > p {
		margin: 10px 0;
	}
	.container3 .row .el-card :deep(.el-card__body) > i {
		color: var(--el-color-success);
	}
</style>
