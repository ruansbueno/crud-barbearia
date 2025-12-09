const routerAtendimento = require('./atendimentoRoute');
const routerUsuario = require('./usuarioRoute');


module.exports = (app) => {
    app.use(routerAtendimento);
    app.use(routerUsuario);
}