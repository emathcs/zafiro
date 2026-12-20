/**
 * Website module
 */

module.exports = function(app, router) {
    /**
     * URL    : /
     * Method : GET
     */
    app.get('/', function(req, res, next) {
        res.render('modules/website/views/index', { title: 'Home' });
    });
}
