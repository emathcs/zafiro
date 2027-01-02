/**
 * MVC init
 */

module.exports = function(app, database, Module) {
    // Constructor
    require('../modules/init')(Module, database.orm);
    // Database
    require('./../database/init')(database.driver, Module);
    // Controller
    require('./controllers/crud')(app, Module);
}
