<template>
	<div style="flex-basis: 100%">
		<!-- Mostrar lista de archivos si el input es múltiple (aunque sea uno) -->
		<template v-if="isMultipleInput() && files.length">
			<el-text style="display: block; margin-top: 20px; margin-bottom: 10px" type="info" size="large"> Archivos seleccionados: {{ files.length }} </el-text>
			<ul style="padding: 0; list-style: none">
				<li
					v-for="(file, idx) in files"
					:key="idx"
					style="margin-bottom: 4px; display: grid; grid-template-columns: 40px 1fr 90px 70px 40px; align-items: center; gap: 8px; border-radius: 8px; padding: 4px 0"
				>
					<span>
						<el-icon :size="32" style="vertical-align: middle; color: #b0b4ba">
							<component :is="getFileIcon(file)" />
						</el-icon>
					</span>
					<span style="font-weight: 400; word-break: break-all">
						<template v-if="file.url">
							<a :href="file.url" target="_blank" style="color: #409eff; text-decoration: underline">{{ file.name }}</a>
						</template>
						<template v-else>
							{{ file.name }}
						</template>
					</span>
					<el-tag size="small" effect="plain" type="success" style="justify-self: start">
						{{ getFileTypeLabel(file) }}
					</el-tag>
					<span class="el-text el-text--info" style="font-size: 13px; justify-self: end">{{ (file.size / 1024).toFixed(1) }} KB</span>
					<span style="justify-self: end">
						<el-icon style="cursor: pointer; color: #e74c3c" @click="removeFile(idx)">
							<svg viewBox="0 0 24 24" width="22" height="22">
								<path fill="currentColor" d="M3 6h18v2H3V6zm2 3h14v13H5V9zm3 2v9h2v-9H8zm4 0v9h2v-9h-2z" />
								<rect x="9" y="2" width="6" height="2" rx="1" fill="currentColor" />
							</svg>
						</el-icon>
					</span>
				</li>
			</ul>
		</template>

		<!-- Mostrar imagen si el archivo es una imagen (solo si es uno) -->
		<el-image v-else-if="isImage()" style="height: 100px; margin-top: 20px" :src="getImage()" fit="contain" />

		<!-- Mostrar tabla principal si el archivo es un CSV (solo si es uno) -->
		<div v-else-if="isCSV() && csv.data.length">
			<el-text style="display: block; margin-top: 20px; margin-bottom: 10px" type="success" size="large">
				Total de registros: {{ csv.data.length.toLocaleString() }}
				<span v-if="csv.data.length > 10">(mostrando los primeros 10 registros)</span>
			</el-text>
			<el-table border lazy table-layout="auto" :data="csv.previewData" class="no-wrap-table" size="default">
				<el-table-column v-for="(header, index) in csv.headers" :key="index" :label="header" :prop="header" />
			</el-table>
		</div>
	</div>
</template>

<script setup>
	import { Picture, VideoCamera, Document, DataAnalysis, Collection, DocumentAdd, Folder, Files } from '@element-plus/icons-vue';
	import { reactive, watch, computed } from 'vue';
	import { validate } from '@/utils/csv.js';
	import { message } from '@/utils/message';

	// PROPS
	const props = defineProps(['item', 'state']);

	// CONSTANTE PARA CABECERAS, DATOS Y TOTAL DE FILAS
	const csv = reactive({
		headers: [],
		data: [],
		previewData: [], // Nueva variable para los primeros 10 registros
	});

	// Obtener ícono según tipo de archivo
	function getFileIcon(file) {
		const name = file && file.name ? file.name : typeof file === 'string' ? file : '';
		if (/\.(jpg|jpeg|png|gif|bmp|webp|svg)$/i.test(name)) return Picture;
		if (/\.(mp4|avi|mov|wmv|flv|mkv)$/i.test(name)) return VideoCamera;
		if (/\.pdf$/i.test(name)) return Document;
		if (/\.csv$/i.test(name)) return DataAnalysis;
		if (/\.(xls|xlsx)$/i.test(name)) return Collection;
		if (/\.(doc|docx)$/i.test(name)) return DocumentAdd;
		if (/\.(zip|rar|7z)$/i.test(name)) return Folder;
		return Files;
	}

	// Etiqueta visual para el tipo de archivo
	function getFileTypeLabel(file) {
		const name = file && file.name ? file.name : typeof file === 'string' ? file : '';
		if (/\.(jpg|jpeg|png|gif|bmp|webp|svg)$/i.test(name)) return 'Imagen';
		if (/\.(mp4|avi|mov|wmv|flv|mkv)$/i.test(name)) return 'Video';
		if (/\.pdf$/i.test(name)) return 'PDF';
		if (/\.csv$/i.test(name)) return 'CSV';
		if (/\.(xls|xlsx)$/i.test(name)) return 'Excel';
		if (/\.(doc|docx)$/i.test(name)) return 'Word';
		if (/\.(zip|rar|7z)$/i.test(name)) return 'ZIP';
		return 'Archivo';
	}

	// Detectar si el input es múltiple (por config del item)
	const isMultipleInput = () => props.item.multiple === true;

	// Obtener archivos seleccionados (soporta 1 o varios)
	const files = computed(() => {
		const val = props.state.form[props.item.prop];
		if (Array.isArray(val)) return val;
		if (val instanceof FileList) return Array.from(val);
		if (val instanceof File) return [val];
		return [];
	});

	// DETECTAR SI ES UNA IMAGEN
	const isImage = () => {
		const file = props.state.form[props.item.prop];
		return (file instanceof File && file.type.startsWith('image/')) || (typeof file === 'string' && /\.(jpg|jpeg|png|gif|bmp|webp|svg)$/i.test(file));
	};

	// DETECTAR SI ES UN CSV
	const isCSV = () => {
		const file = props.state.form[props.item.prop];
		return (file instanceof File && file.type === 'text/csv') || (typeof file === 'string' && /\.csv$/i.test(file));
	};

	// OBTENER IMAGEN
	const getImage = () => {
		const file = props.state.form[props.item.prop];
		return file instanceof File ? URL.createObjectURL(file) : props.state.form[`${props.item.prop}_src`];
	};

	// PROCESAR ARCHIVO CSV
	const processCSV = async () => {
		const file = props.state.form[props.item.prop];

		// Validar el archivo CSV utilizando la función validate
		const result = await validate(file);

		// Manejo de errores: si el archivo no es válido
		if (!result.valid) {
			handleInvalidCSV(result.error);
			return;
		}

		// Procesar y asignar los datos validados
		handleValidCSV(result);
	};

	// Manejo de archivo CSV inválido
	const handleInvalidCSV = (error) => {
		message('error', error); // Mostrar mensaje de error al usuario
		props.state.form[props.item.prop + '_preview'] = null; // Asignar null al preview
	};

	// Manejo de archivo CSV válido
	const handleValidCSV = (result) => {
		// Actualizar headers
		csv.headers = result.headers;

		// Guardar todos los datos sin transformar
		csv.data = result.data;

		// Transformar solo los primeros 10 registros para preview
		csv.previewData = result.data.slice(0, 10).map((row) => {
			return csv.headers.reduce((acc, header, index) => {
				acc[header] = row[index] || '';
				return acc;
			}, {});
		});

		// Asignar el objeto csv al preview
		props.state.form[props.item.prop + '_preview'] = csv;
	};

	// PROCESAR ARCHIVO CUANDO CAMBIE
	watch(
		() => props.state.form[props.item.prop],
		() => {
			// Reiniciar la constante csv
			csv.headers = [];
			csv.data = [];

			if (isCSV()) processCSV();
		},
		{ immediate: true },
	);

	// Eliminar archivo
	function removeFile(idx) {
		const val = props.state.form[props.item.prop];
		if (Array.isArray(val)) {
			val.splice(idx, 1);
		} else if (val instanceof FileList) {
			const arr = Array.from(val);
			arr.splice(idx, 1);
			props.state.form[props.item.prop] = arr;
		}
	}
</script>

<style scoped>
	:deep(.no-wrap-table .cell) {
		white-space: nowrap !important;
	}
</style>
