/**
 * Website module
 */

function getNavLink() {
     return {
         'home'    : '',
         'about'   : '',
         'contact' : '',
     };
}

module.exports = function(app) {

    /**
     * URL    : /
     * Method : GET
     */
    app.get('/', function(req, res, next) {
        var navLinkCss = getNavLink();
        navLinkCss.home = 'active';
        res.render('modules/website/views/index', { title: 'Home', navLinkCss: navLinkCss });
    });

    /**
     * URL    : /about
     * Method : GET
     */
    app.get('/about', function(req, res, next) {
        var navLinkCss = getNavLink();
        navLinkCss.about = 'active';
        res.render('modules/website/views/about', { title: 'About', navLinkCss: navLinkCss });
    });

    /**
     * URL    : /contact
     * Method : GET
     */
    app.get('/contact', function(req, res, next) {
        var navLinkCss = getNavLink();
        navLinkCss.contact = 'active';
        res.render('modules/website/views/contact', { title: 'Contact', navLinkCss: navLinkCss });
    });
}
