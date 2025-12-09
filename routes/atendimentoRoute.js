const { Router } = require('express');
const router = Router();
const atendimentoController = require('../controllers/atendimentoController');


router.get('/atendimentos', (req, res) => {
    if (req.isAuthenticated()) {
        atendimentoController.index(req, res);
    } else {
        res.redirect('/login');
    }
});

router.get('/atendimentos/:id/edit', (req, res) => {
    if (req.isAuthenticated()) {
        atendimentoController.edit(req, res);
    } else {
        res.redirect('/login');
    }
});

router.get('/atendimentos/create', (req, res) => {
    if (req.isAuthenticated()) {
        atendimentoController.create(req, res);
    } else {
        res.redirect('/login');
    }
});

router.post('/atendimentos/store', atendimentoController.store);

router.post('/atendimentos/update', atendimentoController.update);

router.get('/atendimentos/:id', (req, res)=>{
    if (req.isAuthenticated()) {
        atendimentoController.destroy(req, res);
    } else {
        res.redirect('/login');
    }
});

module.exports = router;