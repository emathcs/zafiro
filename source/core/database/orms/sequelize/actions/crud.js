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
     *  INSERT INTO table_name VALUES
     */
    Module.database.actions.create = function (req, res, callback) {
        // Create a new record on the database
        Module.model.create(req.body).then(function (record) {
            req.data = record;
            req.error = false;
            callback();
        }).catch(function (error) {
            res.data = {};
            res.error = error;
            callback();
        });
    }

    /**
     *  SELECT * FROM table_name WHERE id=:id
     */
    Module.database.actions.selectById = function (req, res, callback) {
        var conditions = req.conditions || {};
        conditions.where = conditions.where || {};
        // Set id
        conditions.where.id = req.param('id');
        // Find the first record by id
        Module.model.findOne(conditions).then(function (record) {
            req.data = record;
            res.error = false;
            callback();
        }).catch(function (error) {
            req.data = {};
            res.error = error;
            callback();
        });
    }

    /**
     * Update
     */
    Module.database.actions.update = function (req, res, next) {
        var conditions = req.conditions || {};
        conditions.where = conditions.where || {};
        // Set id
        conditions.where.id = req.param('id');
        // Update the record by id
        Module.model.update(req.body, conditions).then(function () {
            res.error = false;
            req.data = { id: req.param('id')};
            next();
        }).catch(function (error) {
            req.data = {};
            res.error = error;
            next();
        });
    }
}
