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
    // Database
    Module.database = {};
    // Table
    Module['database']['name'] = Module.entity;
    // Schema
    Module['database']['schema'] = {};
    // Total
    var total = Module.attributes.length;
    for (var i = 0; i < total; i++) {
        // Schema
        var field = Module.attributes[i].input.name;
        Module['database']['schema'][field] = { type: orm.STRING };
    }
}
