export default {
	number: {
		formatter(val) {
			if (!val) return '';
			return val.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
		},

		parser(val) {
			return val.replace(/\D/g, '');
		},
	},

	decimal: {
		formatter(val) {
			if (!val) return '';
			let [integer, decimal] = val.split(',');
			integer = integer.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

			return decimal !== undefined ? `${integer},${decimal}` : integer;
		},

		parser(val) {
			let newVal = val.replace(/[^0-9,]/g, '');
			const parts = newVal.split(',');

			if (parts.length > 2) {
				newVal = parts[0] + ',' + parts.slice(1).join('');
			}

			return newVal;
		},
	},
};
