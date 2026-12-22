/**
 * MVC
 */

module.exports = function(app, Module) {
    // Model
    Module.Model = require('./models/crud');
    // Module information
    Module.information = {
        entity: Module.entity,
        labelEntity: Module.labelEntity,
    };
    // Form
    Module.form = {
        inputs: [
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
                        label: 'Admin'
                    },
                    {
                        value: 2,
                        label: 'User'
                    },
                ],
            },
        ]
    };
    // Controller
    require('./controllers/crud')(app, Module);
}
