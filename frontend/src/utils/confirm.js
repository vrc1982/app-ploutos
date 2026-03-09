import { ElMessageBox } from 'element-plus';

export const confirm = (message, onConfirm) => {
	return ElMessageBox.confirm(message, {
		type: 'warning',
		center: true,
		buttonSize: 'large',
		grouping: true,
		showClose: false,
		cancelButtonText: 'Cancelar',
		confirmButtonText: 'Confirmar',
		dangerouslyUseHTMLString: true,
		cancelButtonClass: 'el-button--danger is-plain is-round',
		confirmButtonClass: 'el-button--success is-plain is-round',
	})
		.then(() => {
			onConfirm();
		})
		.catch(() => {});
};
