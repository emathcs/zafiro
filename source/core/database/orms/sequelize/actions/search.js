/**
 * Search methods
 */

module.exports = function (Module) {
    /**
     * SELECT fields FROM table_name
     */
    Module.database.actions.search = function (req, res, callback) {
        var conditions = req.conditions || {};
        var limit = req.query.limit || 10;
        var page = req.query.page || 1;
        // Set limit
        conditions.limit = limit * 1.0;
        // Set start
        conditions.offset = (page - 1) * limit;
        // Get total
        Module.model.count(conditions).then(function (total) {
            // Total
            var pages = Math.floor((total - 1 + limit) / limit);
            // Search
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
