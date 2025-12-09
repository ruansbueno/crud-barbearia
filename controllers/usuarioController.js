const Usuario = require('../models/usuarioModel');
const bcrypt = require('bcrypt');
const passport = require('passport');
const auth = require('../auth');
const formidable = require('formidable');
const fs = require('fs');
const path = require('path');

module.exports = {
    create: async function(req,res){
        if(req.query.erro != null){
            res.render('./cadastro', {erro:1});
        }else{
            res.render('./cadastro.ejs');
        }
    },

    cadastro: async function(req,res){
        let form = new formidable.IncomingForm();

        form.parse(req, async (err,fields,files) => {
            if(await auth.findUser(fields.email[0]) != null){
                res.redirect('./cadastro?erro=usuario-existente');
            }else{
                try {
                    hash = await bcrypt.hash(fields.senha[0], 10);

                    let oldpath = files.foto[0].filepath;
                    var ext = path.extname(files.foto[0].originalFilename);

                    /*if (ext != '.jpg' || ext != '.jpeg' || ext != '.png'){
                        res.redirect('./cadastro?erro=arquivo-invalido');
                    }*/

                    let nomeimg = files.foto[0].newFilename + ext
                    let newpath = path.join(__dirname, '../public/images/', nomeimg);

                    await fs.rename(oldpath, newpath, function (err) {
                        if (err) {
                            console.log(err);
                        }
                    });

                    const newUser = await Usuario.create({
                        email: fields.email[0],
                        nome: fields.nome[0],
                        senha: hash,
                        image: nomeimg
                    })

                    req.login(newUser, function(err){
                        if (err) {
                            return res.redirect('/login');
                        }

                        res.redirect('/atendimentos');
                    });
                }catch (e) {
                    console.log(e);
                    res.redirect('./cadastro');
                }
            }
        });
    },

    formLogin: async function(req, res){
        if(req.query.erro != null){
            res.render('./login', {erro:1});
        }else{
            res.render('./login');
        }
    },

    login: async function(req, res){
        passport.authenticate('local', {
            successRedirect: '/atendimentos',
            failureRedirect: '/login?erro=1'
        })(req, res);
    },

    destroy: async function(req, res){
        req.logout((error) => {
            if(error){
                return res.status(500).send('Erro ao fazer logout');
            }else{
                res.redirect('/login');
            }
        })
    }
}