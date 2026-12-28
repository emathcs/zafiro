/**
 * Database driver
 */

module.exports = function (database, username, password) {
    // Call sequelize
    var Sequelize = require('sequelize');
    // Make connection
    var connection = new Sequelize(database, username, password, {
        host: '127.0.0.1',
        dialect: 'mysql',
    });
    return connection;
};
