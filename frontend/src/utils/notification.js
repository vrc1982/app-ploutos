import { ElNotification } from 'element-plus';

export const notification = (type, title, message) => {
	return ElNotification({
		type: type,
		title: title,
		message: message,
		duration: 0,
		dangerouslyUseHTMLString: true,
	});
};
