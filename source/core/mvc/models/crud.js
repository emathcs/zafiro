/**
 * Model
 */

module.exports = {
    select: function (req, res, callback) {
        req.data = {};
        return callback();
    }
}
