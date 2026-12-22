/**
 * CRUD
 */

module.exports = function(app, Model) {
    /**
     * URL :
     * Method : GET
     */
     app.get('/users', Model.select, function(req, res) {
         res.render('core/mvc/views/index', { title: 'Home', navLinkCss: {}, data: req.data });
     });
}
