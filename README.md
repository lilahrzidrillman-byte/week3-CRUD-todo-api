# Week 3 CRUD Todo API

Express API for the Week 3 Todo CRUD assignment.

## Run

    npm install
    npm start

The server listens on port 3002 by default.

## Routes

- GET /todos - list all todos
- GET /todos/:id - get one todo
- GET /todos/active - list incomplete todos
- GET /todos/completed - list completed todos
- POST /todos - create a todo; task is required
- PATCH /todos/:id - update a todo
- DELETE /todos/:id - delete a todo

Run the checks with npm test.
