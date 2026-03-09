const { Router } = require('express');
const router = Router();
const usuarioController = require('../controllers/usuario');
const { authentication } = require('../middlewares/authentication');

router
	.get('/', authentication, usuarioController.getAll)
	.get('/list', authentication, usuarioController.getList)
	.get('/exportCSV', authentication, usuarioController.exportCSV)
	.get('/download/:id', authentication, usuarioController.download)
	.get('/totales', authentication, usuarioController.totales)
	.get('/:id', authentication, usuarioController.getOne)
	.post('/', authentication, usuarioController.create)
	.put('/:id', authentication, usuarioController.update)
	.delete('/:id', authentication, usuarioController.destroy);

module.exports = router;
