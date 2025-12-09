const { Router } = require('express');
const router = Router();
const usuarioController = require('../controllers/usuarioController')

router.get('/login', (req, res) => {
    if (req.isAuthenticated()){
        res.redirect('/atendimentos');
    }else{
        usuarioController.formLogin(req, res);
    }
});

router.post('/login', usuarioController.login);


router.get('/cadastro', (req, res) => {
    if (req.isAuthenticated()){
        res.redirect('/atendimentos');
    }else{
        usuarioController.create(req, res);
    }
});

router.post('/cadastro', usuarioController.cadastro);

router.post('/destroy', usuarioController.destroy);

module.exports = router;