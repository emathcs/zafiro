/**
 *
 * This file creates all setting for:
 *
 * - Entity
 * - Forms
 * - View
 * - Tables
 *
 */

module.exports = function (Module, orm) {
    // Views
    Module.views = {};
    Module.views.index = [];
    Module.views.add = [];
    Module.views.view = [];
    Module.views.edit = [];
    // Navigation
    Module.navigation = {
        "label": Module.label,
        "name": Module.name,
        "route": Module.route,
    };
    // Database
    Module.database = {};
    // Table
    Module['database']['name'] = Module.entity;
    // Schema
    Module['database']['schema'] = {};
    // Database actions
    Module['database']['actions'] = {};
    // Total
    var total = Module.attributes.length;
    for (var i = 0; i < total; i++) {
        // Schema
        var field = Module.attributes[i].input.name;
        Module['database']['schema'][field] = { type: orm.STRING };

        // Index
        if (Module.attributes[i].visible.index) {
            Module.views.index.push(Module.attributes[i].input);
        }
        // Form
        if (Module.attributes[i].visible.add) {
            Module.views.add.push(Module.attributes[i].input);
        }
        // Form
        if (Module.attributes[i].visible.view) {
            Module.views.view.push(Module.attributes[i].input);
        }
        // Form
        if (Module.attributes[i].visible.edit) {
            Module.views.edit.push(Module.attributes[i].input);
        }
    }
}
