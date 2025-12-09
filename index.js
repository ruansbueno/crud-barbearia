const express = require('express');
const session = require('express-session');
const passport = require('passport');

const app = express();
const port = 3000;

const routerAtendimento = require('./routes/atendimentoRoute');
const routerUsuario = require('./routes/usuarioRoute');

app.set('view engine', 'ejs')
app.use( express.static("public") );
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const MySQLStore = require('express-mysql-session')(session);

app.use(session({
    store: new MySQLStore({
        host: 'localhost', port: '3306', user: "root", password: "",
        database: "controle_atendimento"
    }),
    secret: 'meusegredoobscurobah',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 30 * 60 * 1000 }
}))

app.use(passport.initialize());
app.use(passport.session());

require('./auth').setPassport(passport);

(async () => {
    const database = require('./config/db');
    try {
        const resultado = await database.sync();
    } catch (error) {
        console.log(error);
    }
})();

app.use(routerAtendimento);
app.use(routerUsuario);

app.listen(port)