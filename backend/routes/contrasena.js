const { Router } = require('express');
const router = Router();
const contrasenaController = require('../controllers/contrasena');
const { authentication } = require('../middlewares/authentication');

router.post('/', authentication, contrasenaController.cambiar);

module.exports = router;
