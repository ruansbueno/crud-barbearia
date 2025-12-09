const Database = require('../config/db');
const Sequelize = require('sequelize');

const Usuario = Database.define('usuarios', {
    id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    email: {
        type: Sequelize.STRING(120),
        autoIncrement: false,
        allowNull: false,
    },
    nome: {
        type: Sequelize.STRING(100),
        autoIncrement: false,
        allowNull: false,
    },
    senha: {
        type: Sequelize.STRING(100),
        autoIncrement: false,
        allowNull: false,
    },
    image: {
        type: Sequelize.STRING(60),
        autoIncrement: false,
        allowNull: false,
    },
})

module.exports = Usuario;