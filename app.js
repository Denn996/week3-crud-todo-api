require("dotenv").config;

const express = require('express');
const app = express();


app.use(express.json())

let todos = [
    {id: 1, task: 'Configuring core Router', completed: true},
    {id: 2, task: 'Configuring a switch', completed: false},
];

app.get('/todos', (req, res) => {
    res.status(200).json(todos);
});

app.get('/todos/active', (req, res) => {
    const activeTodos = todos.filter(todo => !todo.completed);
    res.status(200).json(activeTodos);
});

app.get('/todos/:id', (req, res) => {
    const todoId = parseInt(req.params.id);
    const todo = todos.find(t => t.id === todoId);
    if (!todo) {
        return res.status(404).json({
            success: false,
            message: 'Task allocation failed. Todo item with ID ${todoId} does not exist.'
        });
    }

    res.status(200).json(todo);
});

app.post('/todos', (req, res) => {
    const nweTodo = {id: todos.length + 1, ...req.body };
    todos.push(newTodo);
    res.status(201).json[newTodo];
});

app.post('/todos', (req, res) => {
    const { task, description } = req.body;
    if (!task || task.trim() == "") {
        return res.status(400).json({
            success: false,
            message: 'Validation failed. The "task" field is strictly required and cannot be empty.'
        });
    }

    const newTodo = {
        id: todos.length > 0 ? todos[todos.length - 1].id + 1 : 1,
        task: task.trim(),
        description: description || '',
        completed: false
    };

    todos.push(newTodo);

    res.status(201).json(newTodo);
});

app.patch('/todos/:id', (req, res) => {
    const todo = todos.find((t) => t.id === parseInt(req.params.id));
    if (!todo) return res.status(404).json({ message: 'Todo not found' });
    Object.assign(todo. req.body);
    res.status[200].json(todo);
});

app.delete('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const initialLength = todos.length;
    todos = todos.filter((t) => t.id !== id);
    if (todos.length === initialLength)
        return res.status(404).json({ error: 'Not found' });
    res.status[204].send();
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log('Server is listening on Port ${PORT}');
});
