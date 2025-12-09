const Atendimento = require('../models/atendimentoModel');
const formidable = require('formidable');
const fs = require('fs');
const path = require('path');
const auth = require('../auth');
const bcrypt = require("bcrypt");
const Usuario = require("../models/usuarioModel");

module.exports = {
    index: async function(req, res){
        await Atendimento.findAll({
            raw: true
        })
            .then(result=>res.render('atendimento', {dadosAtendimento:result, dadosUsuario:{userId:req.user[0].id,userImg:req.user[0].image}}))
            .catch(err=>console.log(err))
    },

    store: async function(req,res){
        let form = new formidable.IncomingForm();

        form.parse(req, async (err,fields,files) => {
            try {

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

                const newAtendimento = await Atendimento.create({
                    data: fields.data[0],
                    servico: fields.servico[0],
                    cliente: fields.servico[0],
                    image: nomeimg,
                    author: fields.author[0],
                })

                res.redirect('/atendimentos');
            }catch (e) {
                console.log(e);
                res.redirect('/atendimentos/create');
            }
        });
    },

    create: async function(req, res){
        res.render('create', {dadosUsuario:{userId:req.user[0].id,userImg:req.user[0].image}});
    },

    edit: async function(req, res){
        const atendimento = await Atendimento.findByPk(req.params.id);
        res.render('edit', {atendimento:atendimento, dadosUsuario:{userId:req.user[0].id,userImg:req.user[0].image}});
    },

    update: async function(req, res){
        let form = new formidable.IncomingForm();

        form.parse(req, async (err,fields,files) => {
            if (Object.keys(files).length === 0){
                try{
                    const up = await Atendimento.update({
                        data: fields.data[0],
                        servico: fields.servico[0],
                        cliente: fields.cliente[0]
                    },{
                        where:{
                            id: fields.id[0]
                        }
                    });

                    res.redirect('/atendimentos');
                }catch(e){
                    res.redirect(`atendimentos/${fields.id[0]}/edit`)
                }
            }else{
                try {
                    const velhoAtendimento = await Atendimento.findByPk(fields.id[0]);

                    const img = path.join(__dirname, '../public/images/', velhoAtendimento.image);

                    fs.unlink(img, (err) => {
                        if (err && err.code !== 'ENOENT') {
                            console.error('Erro imagem:', err);
                        }
                    });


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

                    const up = await Atendimento.update({
                        data: fields.data[0],
                        servico: fields.servico[0],
                        cliente: fields.cliente[0],
                        image: nomeimg
                    },{
                        where:{
                            id: fields.id[0]
                        }
                    });

                    res.redirect('/atendimentos');
                }catch (e) {
                    console.log(e);
                    res.redirect('/atendimentos/edit');
                }
            }
        });
    },

    destroy: async function(req, res){
        try{
            let atendimento = await Atendimento.findByPk(req.params.id);

            await Atendimento.destroy({
                where: {
                    id:req.params.id
                }
            });


            const img = path.join(__dirname, '../public/images/', atendimento.image);

            fs.unlink(img, (err) => {
                if (err && err.code !== 'ENOENT') {
                    console.error('Erro imagem:', err);
                }
            });
        }catch(e){
            throw e;
        }

        res.redirect('/atendimentos');
    }
}