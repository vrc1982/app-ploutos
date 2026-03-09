import { ElLoading, ElLink } from 'element-plus';
import queryString from 'query-string';
const merge = require('lodash/merge');

// UTILS
import { message } from '@/utils/message';
import { notification } from '@/utils/notification';
import { confirm } from '@/utils/confirm';
import loading from '@/utils/loading';

export default (props) => {
	return merge(
		{
			namespaced: true,
			state: {
				loadingCSV: false,
				loadingData: false,
				table: {
					data: [],
					total: 0,
					pageSize: 0,
					columns: [],
					currentPage: 1,
				},
				form: { id: '' },
				formInit: {},
				formReset: {},
				list: {},
				filter: {},
				customFilter: {},
			},
			mutations: {
				setTable(state, res) {
					state.table.data = res.data;
					state.table.total = res.total;
					state.table.pageSize = res.pageSize;
					if (res.columns) state.table.columns = res.columns;
				},
				reset(state) {
					state.table.data = [];
					state.table.total = 0;
					state.table.pageSize = 0;
					state.table.columns = [];
					state.table.currentPage = 1;

					state.filter = {};
					state.customFilter = {};
				},
				setForm(state, data) {
					state.form = data || JSON.parse(JSON.stringify(state.formInit));
				},
				setFormInit(state) {
					state.formInit = JSON.parse(JSON.stringify(state.form));
				},
				setFormReset(state) {
					state.formReset = JSON.parse(JSON.stringify(state.form));
				},
				setList(state, data) {
					state.list = data;
				},
				setFilter(state, data) {
					state.filter = { ...data };
				},
				setCustomFilter(state, data) {
					state.customFilter = { ...data };
				},
			},
			actions: {
				async getAll(context, params) {
					context.state.loadingData = true;

					if (params.loading) loading.show();

					const url = () => {
						const base = '/api/' + props.name;
						const query = {
							page: context.state.table.currentPage,
							timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
						};

						return base + '?' + queryString.stringify(query) + '&' + queryString.stringify(context.state.filter);
					};

					let res = await fetch(url());

					if (res.status === 200) {
						res = await res.json();

						context.commit('setTable', res);

						if (params.afterLoad) params.afterLoad();
					} else {
						res = await res.json();
						message('error', res.message);
					}

					if (params.loading) loading.hide();

					context.state.loadingData = false;
				},
				async getOne(context, params) {
					if (params.loading) loading.show();

					const url = () => {
						const base = '/api/' + props.name + '/' + params.id;
						const query = {
							timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
						};

						return base + '?' + queryString.stringify(query);
					};

					let res = await fetch(url());

					if (res.status === 200) {
						res = await res.json();

						if ((params.fromApi && context.state.form.id === params.id) || !params.fromApi) {
							context.commit('setForm', res.data);
							context.commit('setFormReset');
						}

						if (params.afterLoad) params.afterLoad();
					} else {
						res = await res.json();
						message('error', res.message);
					}

					if (params.loading) loading.hide();
				},
				async duplicate(context, params) {
					loading.show();

					let res = await fetch('/api/' + props.name + '/duplicate/' + params.id);

					if (res.status === 200) {
						res = await res.json();

						context.commit('setForm', res.data);
						context.commit('setFormReset');

						params.afterLoad();
					} else {
						res = await res.json();
						message('error', res.message);
					}

					loading.hide();
				},
				async getList(context, params) {
					let res = await fetch('/api/' + props.name + '/list');

					if (res.status === 200) {
						res = await res.json();

						context.commit('setList', res.data);
					} else {
						res = await res.json();
						message('error', res.message);
					}
				},
				delete(context, params) {
					confirm(params.message, async () => {
						if (params.loading) loading.show();

						let res = await fetch('/api/' + props.name + '/' + params.id, {
							method: 'delete',
						});

						if (res.status === 200) {
							res = await res.json();

							message('success', res.message);
						} else {
							res = await res.json();
							message('error', res.message);
						}

						if (params.loading) loading.hide();
					});
				},
				async exportCSV(context, params) {
					context.state.loadingCSV = true;

					const url = () => {
						const base = '/api/' + props.name + '/exportCSV';
						const query = {
							timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
						};

						return base + '?' + queryString.stringify(query) + '&' + queryString.stringify(context.state.filter);
					};

					message('info', 'La exportación se está procesando');

					let res = await fetch(url());

					if (res.status === 200) {
						res = await res.json();

						const link = () => {
							window.location = '/api/' + props.name + '/download/' + res.id;
							noti.close();
						};

						const noti = notification('success', 'Exportación finalizada', <ElLink onclick={link}>Descargar archivo</ElLink>);
					} else {
						res = await res.json();
						message('error', res.message);
					}

					context.state.loadingCSV = false;
				},
			},
			getters: {},
		},
		props,
	);
};
