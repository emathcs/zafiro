/**
 * Search
 */

module.exports = function (Module) {
    /*
     * Search function is where you can access directly to make a findAll records
     */
    Module.database.actions.search = function (req, res, callback) {
        var conditions = req.conditions || {};
        var limit = req.params.limit || 10;
        var page = req.params.page || 1;
        // Set limit
        conditions.limit = limit * 1.0;
        // Set start
        conditions.offset = (page - 1) * limit;
        // Get total
        Module.model.count(conditions).then(function (total) {
            // Total.
            var pages = Math.floor((total - 1 + conditions.limit) / conditions.limit);
            // Search.
            Module.model.findAll(conditions).then(function (records) {
                req.data = { pages: pages, records: records };
                req.error = false;
                callback();
            }).catch(function (error) {
                res.data = {};
                res.error = error;
                callback();
            });
        }).catch(function (error) {
            res.data = {};
            res.error = error;
            callback();
        });
    }
}
