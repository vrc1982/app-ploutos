const { Router } = require('express');
const router = Router();

router.use('/', require('./auth'));
router.use('/api/usuario', require('./usuario'));
router.use('/api/cliente', require('./cliente'));
router.use('/api/contrasena', require('./contrasena'));

module.exports = router;
