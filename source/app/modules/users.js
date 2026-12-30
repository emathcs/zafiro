/**
 *
 * Users entity
 *
 */

module.exports = {
    "id": 1,
    "name": "Users",
    "route": "users",
    "entity": "users",
    "description" : "Users",
    "attributes": [
        {
            "id": 1,
            "input": {
                "id": "name",
                "type": "email",
                "name": "username",
                "label": "Username",
                "placeholder": "somename@somedomain.com",
                "required": true,
            },
            "visible": {
                "index": true,
                "form": true,
                "view": true,
                "edit": true,
            },
        },
        {
            "id": 2,
            "input": {
                "id": "password",
                "type": "password",
                "name": "password",
                "label": "Password",
                "placeholder": "Password",
                "required": true,
            },
            "visible": {
                "index": false,
                "form": false,
                "view": false,
                "edit": false,
            },
        },
        {
            "id": 3,
            "input": {
                "id": "role",
                "type": "select",
                "name": "role",
                "label": "Role",
                "placeholder": "Role",
                "required": true,
                "options": [
                    {
                        "id": 1,
                        "value": "admin",
                        "label": "Administrator",
                    },
                    {
                        "id": 1,
                        "value": "agent",
                        "label": "Agent",
                    },
                ],
            },
            "visible": {
                "index": true,
                "form": true,
                "view": false,
                "edit": false,
            },
        },
    ],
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
    },
};
