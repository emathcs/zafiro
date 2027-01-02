module.exports = function (dbDriver, value) {
    dbDriver.sync({ force: value }).then(function(err) {
        if (!err) {
            console.log('An error occurred while creating the table: ', err);
        } else {
            console.log('It worked!');
        }
    });
};
