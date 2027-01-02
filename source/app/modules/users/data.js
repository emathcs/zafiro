/**
 *
 * Users data
 *
 */

module.exports = {
    "id": 1,
    "entity": "user",
    "label": "User",
    "name": "Users",
    "route": "users",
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
                "required": 'required',
            },
            "visible": {
                "index": true,
                "add": true,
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
                "required": 'required',
            },
            "visible": {
                "index": false,
                "add": true,
                "view": false,
                "edit": true,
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
                "required": 'required',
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
                "add": true,
                "view": true,
                "edit": true,
            },
        },
    ],
};
