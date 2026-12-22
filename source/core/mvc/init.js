/**
 * MVC
 */

module.exports = function(app, Module) {
    // Model
    Module.Model = require('./models/crud');
    // Module information
    Module.information = {
        entity: Module.entity,
        labelEntity: Module.labelEntity,
        route: Module.route,
    };
    // Controller
    require('./controllers/crud')(app, Module);
}
