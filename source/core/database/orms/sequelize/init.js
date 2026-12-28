/**
 * Init Sequelize
 */

module.exports = function (dbDriver, Module) {
    // Create the model
    Module.model = dbDriver.define(Module.name, Module.schema);
}
