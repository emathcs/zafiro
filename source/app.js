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

require('./modules/website/init')(app);

// Database driver
var dbDriver = require('./core/database/driver')('zafiro', 'admin', 'adminpass');
dbDriver.sync({ force: true }).then(function(err) {
    if (!err) {
        console.log('An error occurred while creating the table: ', err);
    } else {
        console.log('It worked!');
    }
});

// Users
var Module = {
    entity: 'Users',
    form: [
        {
            name: 'username',
            label: 'Username',
            required: 'required',
            placeholder: 'name@example.com',
            type: 'email'
        },
        {
            name: 'role',
            label: 'Role',
            required: 'required',
            type: 'select',
            options: [
                {
                    value: 1,
                    label: 'Admin',
                },
                {
                    value: 2,
                    label: 'User',
                },
            ],
        },
    ],
    labelEntity: 'User',
    route: 'users',
    simulation: {
        data: [
            {
                id: 1,
                username: 'emathcs@gmail.com',
                role: 'Admin'
            },
            {
                id: 2,
                username: 'example@gmail.com',
                role: 'User'
            },
        ],
        index: [
            {
                field: 'id',
                label: 'Id',
            },
            {
                field: 'username',
                label: 'Username',
            },
            {
                field: 'role',
                label: 'Role',
            },
        ],
        add: {
            id: '',
            username: '',
            role: '',
        },
        view: [
            {
                field: 'id',
                label: 'Id',
            },
            {
                field: 'username',
                label: 'Username',
            },
            {
                field: 'role',
                label: 'Role',
            },
        ],
    }
};

require('./core/mvc/init')(app, Module);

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
