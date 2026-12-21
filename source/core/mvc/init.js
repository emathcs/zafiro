/**
 * MVC
 */

module.exports = function(app) {
    // Controller
    require('./controllers/crud')(app);
}
