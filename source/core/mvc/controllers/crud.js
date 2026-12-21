/**
 * CRUD
 */

module.exports = function(app) {
    /**
     * URL :
     * Method : GET
     */
     app.get('/users', function(req, res, next) {
         res.render('core/mvc/views/index', { title: 'Home', navLinkCss: {} });
     });
}
