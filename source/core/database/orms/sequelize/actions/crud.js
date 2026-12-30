/**
 * Actions
 */

module.exports = function (Module) {
    /**
     *  SELECT * FROM table_name
     */
    Module.database.actions.select = function (req, res, callback) {
        req.data = Module.simulation.data;
        return callback();
    }

    /**
     *  SELECT * FROM table_name WHERE id=:id
     */
    Module.database.actions.selectById = function (req, res, callback) {
        req.data = Module.simulation.data[req.params.id];
        return callback();
    }
}
