const { parentPort, workerData } = require('worker_threads');
const converter = require('json-2-csv');
const uniqid = require('uniqid');
const path = require('path');
const fs = require('fs');
require('module-alias/register');

const controller = require('@root/controllers/' + workerData.name);

(async () => {
	const data = await controller.getData({
		...workerData.query,
		user: workerData.user,
		page: 1,
		limit: 1000000,
	});

	const csv = await converter.json2csv(data.rows, {
		delimiter: { field: ';' },
		keys: workerData.keys.filter((item) => item !== null),
		emptyFieldValue: '',
	});
	const id = uniqid();

	if (!fs.existsSync(workerData.dir)) fs.mkdirSync(workerData.dir, { recursive: true });
	fs.writeFileSync(path.join(workerData.dir, id + '.csv'), csv);

	parentPort.postMessage(id);
})();
