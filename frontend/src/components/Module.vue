<template>
	<div class="module">
		<div class="menu" v-if="type === 'full' || type === 'table' || slots.data">
			<template v-if="store.state.viewport.width >= 700">
				<div class="title">
					<h2>{{ props.config.plural }}</h2>
					<span v-if="store.state.viewport.width >= 1100">{{ props.config.title }}</span>
				</div>
				<div class="space"></div>
				<slot name="filter" />
				<el-button
					size="large"
					type="success"
					plain
					circle
					@click="props.config.actions.refresh()"
					v-if="props.config.actions.refresh !== false"
					:icon="Refresh"
					:loading="state.loadingData"
				/>
				<el-button size="large" type="success" plain round @click="props.config.actions.create()" v-if="props.config.actions.create !== false">Crear {{ props.config.singular }}</el-button>
				<el-button
					size="large"
					type="success"
					plain
					round
					@click="props.config.actions.exportCSV"
					v-if="props.config.actions.exportCSV !== false && state.table.data.length"
					:loading="state.loadingCSV"
					>Exportar a CSV</el-button
				>
			</template>
			<template v-else>
				<slot name="filter" />
				<el-button
					size="large"
					type="success"
					plain
					circle
					@click="props.config.actions.refresh()"
					v-if="props.config.actions.refresh !== false"
					:icon="Refresh"
					:loading="state.loadingData"
				/>
				<el-button size="large" type="success" plain circle @click="props.config.actions.create()" v-if="props.config.actions.create !== false" :icon="Plus" />
				<el-button
					size="large"
					type="success"
					plain
					circle
					@click="props.config.actions.exportCSV"
					:icon="Download"
					v-if="props.config.actions.exportCSV !== false && state.table.data.length"
					:loading="state.loadingCSV"
				/>
			</template>
		</div>

		<slot name="data" />

		<template v-if="type === 'full' || type === 'table'">
			<el-table
				:table-layout="config.table.tableLayout"
				:row-class-name="config.table.rowClassName"
				:data="state.table.data"
				@row-click="props.config.actions.update"
				:size="props.config.table.size"
				ref="table"
			>
				<el-table-column v-if="props.config.table.expand" type="expand">
					<template #default="data">
						<component :is="props.config.table.expand" :data="data.row" />
					</template>
				</el-table-column>
				<el-table-column
					v-for="column in props.config.table.columns.filter(Boolean)"
					:width="column.width"
					:min-width="column.minWidth"
					:prop="column.prop"
					:align="column.align"
					:key="column.prop"
				>
					<template #header>
						{{ column.label }} <br />
						<el-select
							v-if="column.filter?.type === 'select'"
							v-model="props.config.filter[column.filter?.name || column.prop]"
							clearable
							placeholder=" "
							@change="props.config.actions.refresh()"
							filterable
						>
							<el-option v-for="(option, index) in column.filter.options" :key="index" :label="option" :value="!isNaN(Number(index)) ? Number(index) : index" />
						</el-select>
						<el-select
							v-else-if="column.filter?.type === 'boolean'"
							v-model="props.config.filter[column.filter?.name || column.prop]"
							clearable
							placeholder=" "
							@change="props.config.actions.refresh()"
						>
							<el-option :label="column.filter.activeText || 'Si'" value="1" />
							<el-option :label="column.filter.inactiveText || 'No'" value="0" />
						</el-select>
						<el-select
							v-else-if="column.type === 'boolean' && column.filter !== false"
							v-model="props.config.filter[column.filter?.name || column.prop]"
							clearable
							placeholder=" "
							@change="props.config.actions.refresh()"
						>
							<el-option label="Si" value="1" />
							<el-option label="No" value="0" />
						</el-select>
						<el-date-picker
							v-else-if="column.filter?.type === 'daterange'"
							v-model="props.config.filter[column.filter?.name || column.prop]"
							type="daterange"
							start-placeholder="Desde"
							end-placeholder="Hasta"
							format="DD-MM-YYYY"
							value-format="YYYY-MM-DD"
							@change="props.config.actions.refresh()"
						/>
						<el-input v-else-if="column.filter !== false" v-model="props.config.filter[column.filter?.name || column.prop]" @change="props.config.actions.refresh()" />
					</template>
					<template #default="scope">
						<template v-if="get(scope.row, column.prop) === undefined || get(scope.row, column.prop) === null || get(scope.row, column.prop) === ''">&ZeroWidthSpace;</template>
						<template v-else-if="column.type === 'tag'">
							<div style="display: flex; align-items: center; width: 100%">
								<el-tag :type="get(scope.row, column.prop.replace(/_id$/, '') + '_type')" :round="true" style="flex: 1 1 auto; white-space: normal">
									{{ get(scope.row, column.prop.replace(/_id$/, '') + '_value') }}
								</el-tag>
							</div>
						</template>
						<template v-else-if="column.type === 'tags'">
							<template v-for="(tag, idx) in get(scope.row, column.prop) || []" :key="idx">
								<el-tag type="success" :round="true" style="margin-right: 4px">{{ tag }}</el-tag>
							</template>
						</template>
						<template v-else-if="column.type === 'boolean'">
							<el-icon :size="17" color="var(--el-color-success-light-3)" v-if="get(scope.row, column.prop) === 1"><CircleCheckFilled /></el-icon>
							<el-icon :size="17" color="var(--el-color-danger-light-3)" v-if="get(scope.row, column.prop) === 0"><CircleCloseFilled /></el-icon>
						</template>
						<template v-else-if="column.type === 'html'">
							<div v-html="get(scope.row, column.prop)"></div>
						</template>
						<template v-else>{{ get(scope.row, column.prop) }}</template>
					</template>
				</el-table-column>
				<el-table-column fixed="right" :width="store.getters.tableOptionsWidth" v-if="props.config.table.actions">
					<template #default="scope">
						<el-select
							v-if="props.config.table.actions(scope.row).length"
							@click.stop
							size="small"
							placeholder="Acciones"
							@change="(action) => props.config.table.action(action, scope.row)"
						>
							<el-option v-for="action in props.config.table.actions(scope.row)" :value="action[1]">{{ action[0] }}</el-option>
						</el-select>
					</template>
				</el-table-column>

				<template #empty>
					<el-empty v-if="!state.loadingData" :description="props.config.table.emptyText()" />
					<el-empty v-else>
						<template #image="scope">&nbsp;</template>
						<template #description="scope">&nbsp;</template>
					</el-empty>
				</template>
			</el-table>

			<el-pagination
				v-if="state.table.total"
				size="small"
				layout="total, prev, pager, next"
				v-model:current-page="state.table.currentPage"
				:page-size="state.table.pageSize"
				:total="state.table.total"
				:pagerCount="store.getters.tablePagerCount"
				@current-change="props.config.actions.setPage"
			/>
		</template>

		<el-dialog
			v-model="props.config.form.visible"
			v-if="!props.config.form.destroyed"
			:title="props.config.form.title"
			:before-close="props.config.form.onBeforeClose"
			@closed="props.config.form.onClosed"
			:center="true"
			:show-close="false"
			:append-to-body="true"
			:style="props.config.form.style || {}"
		>
			<template #header="{ close, titleId, titleClass }">
				<span
					role="heading"
					aria-level="2"
					class="el-dialog__title"
					:contenteditable="props.config.form.titleField ? true : false"
					@input="(e) => (state.form[props.config.form.titleField] = e.target.textContent)"
					@blur="(e) => (state.form[props.config.form.titleField] = e.target.textContent)"
				>
					{{ props.config.form.titleField ? state.form[props.config.form.titleField] : props.config.form.title }}
				</span>
			</template>

			<el-form :model="state.form" label-position="top" :rules="props.config.form.rules" size="large" ref="form">
				<template v-if="props.config.form.tabs?.filter(Boolean)">
					<el-tabs v-model="props.config.form.activeTab" :stretch="true" @tab-change="props.config.form.onTabChange">
						<el-tab-pane v-for="(tab, index) in props.config.form.tabs.filter(Boolean)" :label="tab.label" :name="index" :style="tab.style || {}">
							<template v-if="tab.collapse">
								<el-collapse v-model="props.config.form.activeCollapse" expand-icon-position="left" accordion>
									<el-collapse-item v-for="(collapse, index) in tab.collapse.filter(Boolean)" :name="index" :disabled="collapse.disabled">
										<template #title>
											<div v-html="collapse.title"></div>
										</template>

										<FormItems :items="collapse.items" :state="state" />
									</el-collapse-item>
								</el-collapse>
							</template>
							<template v-else>
								<FormItems :items="tab.items" :state="state" />
							</template>
						</el-tab-pane>
					</el-tabs>
				</template>
				<template v-else>
					<FormItems :items="props.config.form.items" :state="state" />
				</template>
			</el-form>
			<template #footer>
				<el-button size="large" type="danger" plain round @click="props.config.form.close">Cancelar</el-button>
				<el-button size="large" type="success" plain round @click="props.config.form.submit">Guardar</el-button>
			</template>
		</el-dialog>
	</div>
</template>

<script setup>
	import { onMounted, onBeforeUnmount, ref, computed, provide, useSlots, getCurrentInstance } from 'vue';
	import { useStore } from 'vuex';
	import { Refresh, Plus, Download, CircleCheckFilled, CircleCloseFilled } from '@element-plus/icons-vue';

	// COMPONENTS
	import FormItems from '@/components/FormItems.vue';

	// INSTANCE
	const instance = getCurrentInstance();
	const form_item = instance.parent.parent.type.name === 'ElFormItem';

	// LODASH
	const merge = require('lodash/merge');
	const get = require('lodash/get');

	// SLOTS
	const slots = useSlots();

	// UTILS
	import { message } from '@/utils/message';
	import { confirm } from '@/utils/confirm';
	import { getText } from '@/utils/textTemplates';
	import loading from '@/utils/loading';

	// PROPS
	const props = defineProps(['config']);

	// REFS
	const table = ref();
	const form = ref();

	// MODULE TYPE
	const type = (() => {
		if (props.config.table && props.config.form) return 'full';
		if (props.config.table && !props.config.form) return 'table';
		if (props.config.form && !props.config.table) return 'form';
	})();

	// ON MOUNTED
	onMounted(() => {
		props.config.filter = { ...state.filter };

		// Only load if skipInitialLoad is not true
		if ((type === 'full' || type === 'table' || slots.data) && !props.config.skipInitialLoad) {
			props.config.actions.refresh(true);
		}
	});

	// ON UNMOUNTED
	onBeforeUnmount(() => {
		store.commit(props.config.name + '/reset');
	});

	// CONFIG
	merge(
		props.config,
		merge(
			{
				utils: {
					hasFilter() {
						return Object.values(state.filter).some((value) => !!value);
					},
				},
				actions: {
					// Ejecuta el action getAll del store
					refresh(first = false) {
						const combinedFilter = {
							...props.config.filter,
							...state.customFilter,
						};

						store.commit(props.config.name + '/setFilter', combinedFilter);

						store.dispatch(props.config.name + '/getAll', {
							loading: !form_item ? true : !first,
							afterLoad: () => {
								if (table.value) table.value.setScrollTop(0);
							},
						});
					},

					// Ejecuta el action setFormReset del store y muestra formulario para crear registro
					create() {
						store.commit(props.config.name + '/setFormReset');
						props.config.form.open();
					},

					// Ejecuta el action exportCSV del store
					exportCSV() {
						store.dispatch(props.config.name + '/exportCSV');
					},

					// Ejecuta el action getOne del store y muestra formulario para modificar registro
					update(data) {
						store.dispatch(props.config.name + '/getOne', {
							id: data.id,
							loading: true,
							afterLoad: () => {
								props.config.form.open();
							},
						});
					},

					// Llama a action delete del store
					delete(data) {
						store.dispatch(props.config.name + '/delete', {
							id: data.id,
							message: 'Se eliminará ' + props.config.singular + ' <b>' + props.config.identification(data) + '</b><br>¿Deseas continuar?',
							loading: true,
						});
					},

					// Actualiza state.table.currentPage con la página seleccionada de la paginación
					setPage(page) {
						state.table.currentPage = page;
						props.config.actions.refresh();
					},
				},
				table: {
					action(action, row) {
						props.config.actions[action](row);
					},
					actions() {
						return [
							['Editar', 'update'],
							['Eliminar', 'delete'],
						];
					},
					emptyText() {
						return props.config.utils.hasFilter()
							? `No existen ${props.config.plural} para la búsqueda ingresada.`
							: `No existen ${props.config.plural}, para crear un registro haga clic en el botón Crear ${props.config.singular}.`;
					},
					size: 'default',
					tableLayout: 'fixed',
				},
				form: {
					visible: false,
					destroyed: false,
					activeTab: 0,
					activeCollapse: 0,
					title: computed(() => (state.form.title ? state.form.title : state.form.id ? props.config.identification(state.form) : 'Crear ' + props.config.singular)),
					size: 'default',
					open() {
						props.config.form.visible = true;
					},
					close() {
						props.config.form.beforeClose();
					},
					beforeClose() {
						if (JSON.stringify(state.form) === JSON.stringify(state.formReset)) {
							props.config.form.visible = false;
						} else {
							confirm(getText('general.descartarCambios'), () => {
								props.config.form.visible = false;
							});
						}
					},
					onBeforeClose() {
						props.config.form.beforeClose();
					},
					onClosed() {
						store.commit(props.config.name + '/setForm');
						props.config.form.destroyed = true;
						props.config.form.activeTab = 0;
						props.config.form.activeCollapse = 0;

						setTimeout(() => {
							props.config.form.destroyed = false;
						});
					},
					submit() {
						form.value.validate(async (valid, info) => {
							if (valid) {
								loading.show();

								const data = new FormData();
								for (const index in state.form) {
									if (index.endsWith('_preview')) continue;

									let value = state.form[index];

									if (value === true) value = 1;
									if (value === false) value = 0;
									if (value === null) value = '';

									if (Array.isArray(value)) {
										// Handle array of values
										for (const i in value) {
											if (value[i] instanceof File) {
												data.append(`${index}[]`, value[i]);
											} else if (value[i] instanceof Object) {
												data.append(`${index}[]`, JSON.stringify(value[i]));
											} else {
												data.append(`${index}[]`, value[i]);
											}
										}
									} else if (value instanceof Object && !(value instanceof File)) {
										// Handle single object
										data.append(index, JSON.stringify(value));
									} else {
										// Handle primitive values
										if (!(index === 'id' && !state.form['id'])) {
											data.append(index, value);
										}
									}
								}

								const id = state.form.id;
								let res = await fetch('/api/' + props.config.name + (id ? '/' + id : ''), {
									method: id ? 'put' : 'post',
									body: data,
								});

								if (res.status === 200) {
									res = await res.json();
									props.config.form.visible = false;
									message('success', res.message);
								} else {
									res = await res.json();
									message('error', res.message);
								}

								loading.hide();
							} else {
								message('warning', 'Verifica los datos del formulario');
							}
						});
					},
				},
			},
			props.config,
		),
	);

	// STORE STATE
	const store = useStore();
	const state = store.state[props.config.name];

	// PROVIDE
	provide('store', store);
	provide('state', state);
	provide('config', props.config);
</script>
