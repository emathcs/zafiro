/**
 * MVC
 */

module.exports = function(app, database, Module) {
    // Constructor
    require('../modules/init')(Module, database.orm);
    // Database
    require('./../database/init')(database.driver, Module);

    /*
    // Model
    require('./models/crud')(Module);
    // Module information
    Module.information = {
        entity: Module.entity,
        labelEntity: Module.labelEntity,
        route: Module.route,
    };

    // Model
    require('./../database/init')(database.driver, Module);
    // Controller
    require('./controllers/crud')(app, Module);
    */
}
