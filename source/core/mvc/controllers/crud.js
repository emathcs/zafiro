/**
 * CRUD
 */

module.exports = function(app, Module) {
    /**
     * URL : /users
     * Method : GET
     */
    app.get('/' + Module.route, Module.database.actions.search, function(req, res) {
        res.render('core/mvc/views/index', { title: 'Users', navLinkCss: {}, data: req.data.records, moduleInformation: Module.information, fields: Module.simulation.index });
    });

    /**
     * URL : /users
     * Method : GET
     */
    app.get('/' + Module.route + '/page/:page/limit/:limit', Module.database.actions.search, function(req, res) {
        res.render('core/mvc/views/index', { title: 'Users', navLinkCss: {}, data: req.data.records, moduleInformation: Module.information, fields: Module.simulation.index });
    });

    /**
     * URL : /users/add
     * Method : GET
     */
    app.get('/' + Module.route + '/add', function(req, res) {
        res.render('core/mvc/views/add', { title: 'Add user', navLinkCss: {}, moduleInformation: Module.information, form: Module.views.add, data: Module.simulation.add });
    });

    /**
     * URL : /users/add
     * Method : POST
     */
    app.post('/' + Module.route + '/add', Module.database.actions.create, function(req, res) {
        if (!req.data.error) {
            return res.redirect('/' + Module.route + '/view/' + req.data.id);
        }
        res.render('core/mvc/views/add', { title: 'Add user', navLinkCss: {}, moduleInformation: Module.information, form: Module.views.add, data: req.data });
    });

    /**
     * URL : /users/view/:id
     * Method : GET
     */
    app.get('/' + Module.route + '/view/:id', Module.database.actions.selectById, function(req, res) {
        res.render('core/mvc/views/view', { title: 'View user', navLinkCss: {}, moduleInformation: Module.information, data: req.data, fields: Module.simulation.view });
    });

    /**
     * URL : /users/edit/:id
     * Method : GET
     */
    app.get('/' + Module.route + '/edit/:id', Module.database.actions.selectById, function(req, res) {
        res.render('core/mvc/views/edit', { title: 'Edit user', navLinkCss: {}, moduleInformation: Module.information, form: Module.views.edit, data: req.data });
    });

    /**
     * URL : /users/edit/:id
     * Method : POST
     */
    app.post('/' + Module.route + '/edit/:id', Module.database.actions.update, function(req, res) {
        if (!req.data.error) {
            return res.redirect('/' + Module.route + '/view/' + req.data.id);
        }
        res.render('core/mvc/views/edit', { title: 'Edit user', navLinkCss: {}, moduleInformation: Module.information, form: Module.views.edit, data: req.data });
    });
}
