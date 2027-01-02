/**
 * Init Users module
 */

module.exports = function (app, database, Module) {
    Module.Users = require('./data');
    require('../../../core/mvc/init')(app, database, Module.Users);
}
