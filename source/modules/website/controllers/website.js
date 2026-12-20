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

    /**
     * URL    : /about
     * Method : GET
     */
    app.get('/about', function(req, res, next) {
        res.render('modules/website/views/about', { title: 'About' });
    });

    /**
     * URL    : /contact
     * Method : GET
     */
    app.get('/contact', function(req, res, next) {
        res.render('modules/website/views/contact', { title: 'Contact' });
    });
}
