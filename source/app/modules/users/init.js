/**
 *
 */

module.exports = function (app, database, Module) {
    Module.Users = require('./users');
    Module.Users.before = require('./users-before')
    require('../../../core/mvc/init')(app, database, Module.Users);
}
