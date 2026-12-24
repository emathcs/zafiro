/**
 * Module to manage to connect the database:
 *
 * - MySQL
 */

module.exports = function (dbname, username, password) {
    // Call sequelize
    var Sequelize = require('sequelize');
    // Make connection
    var connection = new Sequelize(dbname, username, password, {
        host: '127.0.0.1',
        dialect: 'mysql'
    });
    return connection;
};
