import { ElMessage } from 'element-plus';

export const message = (type, message) => {
	return ElMessage({
		type: type,
		message: message,
		grouping: true,
		duration: 5000,
		showClose: true,
		dangerouslyUseHTMLString: true,
	});
};
