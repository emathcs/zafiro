/**
 * Website module
 */

const base = 'app';
const getNavLink = require('../tools/menu');

module.exports = function(app) {

    /**
     * URL    : /
     * Method : GET
     */
    app.get('/', function(req, res, next) {
        var navLinkCss = getNavLink();
        navLinkCss.home = 'active';
        res.render(base + '/website/views/index', { title: 'Home', navLinkCss: navLinkCss });
    });

    /**
     * URL    : /about
     * Method : GET
     */
    app.get('/about', function(req, res, next) {
        var navLinkCss = getNavLink();
        navLinkCss.about = 'active';
        res.render(base + '/website/views/about', { title: 'About', navLinkCss: navLinkCss });
    });

    /**
     * URL    : /contact
     * Method : GET
     */
    app.get('/contact', function(req, res, next) {
        var navLinkCss = getNavLink();
        navLinkCss.contact = 'active';
        res.render(base + '/website/views/contact', { title: 'Contact', navLinkCss: navLinkCss });
    });
}
