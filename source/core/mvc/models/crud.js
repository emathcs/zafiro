/**
 * Model
 */

module.exports = function (Module) {
    /**
     *  SELECT * FROM table_name
     */
    Module.select = function (req, res, callback) {
        req.data = Module.simulation.data;
        return callback();
    }

    /**
     *  SELECT * FROM table_name WHERE id=:id
     */
    Module.selectById = function (req, res, callback) {
        req.data = Module.simulation.data[req.params.id];
        return callback();
    }
}
