/**
 * Model
 */

module.exports = function (Module) {
    Module.select = function (req, res, callback) {
        req.data = Module.simulation.data;
        return callback();
    }
}
