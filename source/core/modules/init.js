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

module.exports = function (Module, entity, orm) {
    var index = entity.name;
    // Init the module
    Module[index] = {};
    // Module name
    Module[index]['name'] = entity.name;
    // CRUD route
    Module[index]['route'] = entity.route;
    // Entity name
    Module[index]['entity'] = entity.route;
    // Schema
    Module[index]['schema'] = {};
    // Total
    var total = entity.attributes.length;
    for (var i = 0; i < total; i++) {
        // Schema
        var field = entity.attributes[i].input.name;
        Module[index]['schema'][field] = { type: orm.STRING };
    }
}
