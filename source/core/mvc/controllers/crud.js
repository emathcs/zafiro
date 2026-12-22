/**
 * CRUD
 */

module.exports = function(app, Module) {
    /**
     * URL : /users
     * Method : GET
     */
     app.get('/users', Module.Model.select, function(req, res) {
         res.render('core/mvc/views/index', { title: 'Users', navLinkCss: {}, data: req.data, moduleInformation: Module.information });
     });

    /**
     * URL : /users/add
     * Method : GET
     */
     app.get('/users/add', function(req, res) {
         res.render('core/mvc/views/add', { title: 'Add user', navLinkCss: {}, moduleInformation: Module.information, form: Module.form });
     });

    /**
     * URL : /users/view
     * Method : GET
     */
     app.get('/users/view', function(req, res) {
         res.render('core/mvc/views/view', { title: 'View user', navLinkCss: {}, moduleInformation: Module.information  });
     });

    /**
     * URL : /users/add
     * Method : GET
     */
     app.get('/users/edit', function(req, res) {
         res.render('core/mvc/views/edit', { title: 'Edit user', navLinkCss: {}, moduleInformation: Module.information, form: Module.form });
     });
}
