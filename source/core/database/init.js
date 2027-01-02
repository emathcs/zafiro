/**
 * Init the database
 */

module.exports = function (dbDriver, Module) {
    // Init Sequelize
    require('./orms/sequelize/init')(dbDriver, Module);
}
