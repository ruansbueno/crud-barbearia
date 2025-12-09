const bcrypt = require('bcrypt');
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const Usuario = require('./models/usuarioModel');

async function findUser(email) {
    let dadosBanco = await Usuario.findAll({
        raw: true,
        where: {
            email: email
        }
    });
    if (dadosBanco.length > 0)
        return dadosBanco[0];
    else
        return null
}

let setPassport = (passport) => {

    passport.serializeUser((user, done) => {
        done(null, user.id);
    });

    passport.deserializeUser(async (id, done) => {
        try {
            let user = await Usuario.findAll({
                where: {
                    id: id
                }
            })
            done(null, user);
        } catch (err) {
            done(err, null);
        }
    });

    passport.use(new LocalStrategy({usernameField: 'email', passwordField: 'senha'},
        async (email, senha, done) => {
            try {
                const user = await findUser(email);
                // usuário inexistente
                if (!user) {
                    console.log('usuario não existe')
                    return done(null, false)
                }
                // comparando as senhas
                const isValid = bcrypt.compareSync(senha, user.senha);
                if (!isValid) {
                    console.log('senha incorreta')
                    return done(null, false);
                }

                return done(null, user)
            } catch (err) {
                console.log('erro fudido');
                done(err, false);
            }
        }
    ))

}

module.exports = {
    findUser,
    setPassport
}
