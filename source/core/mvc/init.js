/**
 * MVC
 */

module.exports = function(app) {
    // Model
    var Model = require('./models/crud');
    // Controller
    require('./controllers/crud')(app, Model);
}
