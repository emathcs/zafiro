var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, ''));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Expose Bootstrap's CSS and JS folders
app.use('/css', express.static(path.join(__dirname, 'node_modules/bootstrap/dist/css')));
app.use('/js', express.static(path.join(__dirname, 'node_modules/bootstrap/dist/js')));

/**
 * Modules
 */
var router = express.Router();

require('./app/website/init')(app);

// Database
var database = {
    orm: require('sequelize'),
    driver: require('./core/database/tools/driver')('zafiro', 'admin', 'adminpass')
};
require('./core/database/tools/sync')(database.driver, false);

var Module = {};

Module.Users = require('./app/modules/users');
Module.Users.before = require('./app/modules/users-before');
require('./core/mvc/init')(app, database, Module.Users);

/**
 * End modules
 */

// catch 404 and forward to error handler
app.use(function(req, res, next) {
    next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
    // set locals, only providing error in development
    res.locals.message = err.message;
    res.locals.error = req.app.get('env') === 'development' ? err : {};

    // render the error page
    res.status(err.status || 500);
    res.render('views/error');
});

module.exports = app;
