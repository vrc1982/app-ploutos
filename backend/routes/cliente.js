const { Router } = require('express');
const router = Router();
const clienteController = require('../controllers/cliente');
const { authentication } = require('../middlewares/authentication');

router
	.get('/', authentication, clienteController.getAll)
	.get('/list', authentication, clienteController.getList)
	.get('/exportCSV', authentication, clienteController.exportCSV)
	.get('/download/:id', authentication, clienteController.download)
	.get('/:id', authentication, clienteController.getOne)
	.post('/', authentication, clienteController.create)
	.put('/:id', authentication, clienteController.update)
	.delete('/:id', authentication, clienteController.destroy);

module.exports = router;
