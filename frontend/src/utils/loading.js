import { ElLoading } from 'element-plus';
let loading = null;

export default {
	show() {
		document.querySelectorAll('button').forEach((button) => {
			button.disabled = true;
		});

		loading = ElLoading.service();
	},

	hide() {
		document.querySelectorAll('button').forEach((button) => {
			button.disabled = false;
		});

		loading.close();
	},
};
