/**
 *
 */

module.exports = function (dbDriver, Module) {
    // Call a respective init of the respective database type
    require(path + '/core/database/orms/sequelize/init')(path, dbDriver, Module);
}
