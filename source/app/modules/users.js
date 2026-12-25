/**
 * Users entity
 */

module.exports = {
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
}
