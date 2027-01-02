/**
 * CRUD
 */

module.exports = function(app, Module) {
    /**
     * URL : /users
     * Method : GET
     */
    app.get('/' + Module.route, Module.database.actions.search, function(req, res) {
        res.render('core/mvc/views/index', { title: 'Users', navLinkCss: {}, data: req.data.records, navigation: Module.navigation, fields: Module.simulation.index });
    });

    /**
     * Create
     *
     * URL : /users/add
     * Method : GET
     */
    app.get('/' + Module.route + '/add', function(req, res) {
        res.render('core/mvc/views/add', { title: 'Add ' + Module.label, navLinkCss: {}, navigation: Module.navigation, form: Module.views.add, data: Module.simulation.add });
    });

    /**
     * Create
     *
     * URL : /users/add
     * Method : POST
     */
    app.post('/' + Module.route + '/add', Module.database.actions.create, function(req, res) {
        if (!req.data.error) {
            return res.redirect('/' + Module.route + '/view/' + req.data.id);
        }
        res.render('core/mvc/views/add', { title: 'Add ' + Module.label, navLinkCss: {}, navigation: Module.navigation, form: Module.views.add, data: Module.simulation.add });
    });

    /**
     * Read
     *
     * URL : /users/view/:id
     * Method : GET
     */
    app.get('/' + Module.route + '/view/:id', Module.database.actions.read, function(req, res) {
        res.render('core/mvc/views/view', { title: 'View ' + Module.label, navLinkCss: {}, navigation: Module.navigation, data: req.data, fields: Module.simulation.view });
    });

    /**
     * Update
     *
     * URL : /users/edit/:id
     * Method : GET
     */
    app.get('/' + Module.route + '/edit/:id', Module.database.actions.read, function(req, res) {
        res.render('core/mvc/views/edit', { title: 'Edit ' + Module.label, navLinkCss: {}, navigation: Module.navigation, form: Module.views.edit, data: req.data });
    });

    /**
     * Update
     *
     * URL : /users/edit/:id
     * Method : POST
     */
    app.post('/' + Module.route + '/edit/:id', Module.database.actions.update, function(req, res) {
        if (!req.data.error) {
            return res.redirect('/' + Module.route + '/view/' + req.data.id);
        }
        res.render('core/mvc/views/edit', { title: 'Edit ' + Module.label, navLinkCss: {}, navigation: Module.navigation, form: Module.views.edit, data: req.data });
    });

    /**
     * Delete
     *
     * URL: /users/delete/:id
     * Method: POST
     */
    app.post('/' + Module.route + '/delete/:id', Module.database.actions.delete, function (req, res) {
        return res.redirect('/' + Module.route);
    });
}
