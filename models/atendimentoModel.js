const Database = require('../config/db');
const Sequelize = require('sequelize');

const Atendimento = Database.define('atendimento', {
    id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    data: {
        type: Sequelize.DATE,
        autoIncrement: false,
        allowNull: false,
    },
    servico: {
        type: Sequelize.STRING(100),
        autoIncrement: false,
        allowNull: false,
    },
    cliente: {
        type: Sequelize.STRING(100),
        autoIncrement: false,
        allowNull: false,
    },
    image: {
        type: Sequelize.STRING(60),
        autoIncrement: false,
        allowNull: false,
    },
    author: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
            model: 'usuarios',
            key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
    },
})

module.exports = Atendimento;