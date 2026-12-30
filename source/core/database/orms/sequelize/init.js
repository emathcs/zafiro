/**
 * Init Sequelize
 */

module.exports = function (dbDriver, Module) {
    // Mapping the table
    Module.model = dbDriver.define(Module.database.name, Module.database.schema);

    // Actions
    require('./actions/crud')(Module);
}
