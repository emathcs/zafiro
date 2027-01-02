/**
 * Init Users module
 */

module.exports = function (app, database, Module) {
    Module.Users = require('./data');
    Module.Users.before = require('./users-before')
    require('../../../core/mvc/init')(app, database, Module.Users);
}
