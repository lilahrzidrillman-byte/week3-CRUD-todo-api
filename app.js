const express = require('express');

const app = express();
app.use(express.json());

let todos = [
  { id: 1, task: 'Learn Node.js', completed: false },
  { id: 2, task: 'Build CRUD API', completed: false },
];

app.get('/todos', (req, res) => {
  res.status(200).json(todos);
});

app.get('/todos/active', (req, res) => {
  res.status(200).json(todos.filter((todo) => !todo.completed));
});

app.get('/todos/completed', (req, res) => {
  res.status(200).json(todos.filter((todo) => todo.completed));
});

app.get('/todos/:id', (req, res) => {
  const id = Number.parseInt(req.params.id, 10);
  const todo = todos.find((item) => item.id === id);

  if (!todo) {
    return res.status(404).json({ message: 'Todo not found' });
  }

  return res.status(200).json(todo);
});

app.post('/todos', (req, res) => {
  const { task } = req.body;

  if (typeof task !== 'string' || task.trim() === '') {
    return res.status(400).json({ error: 'The task field is required' });
  }

  const nextId = todos.length > 0 ? Math.max(...todos.map((todo) => todo.id)) + 1 : 1;
  const newTodo = {
    id: nextId,
    task: task.trim(),
    completed: req.body.completed === true,
  };

  todos.push(newTodo);
  return res.status(201).json(newTodo);
});

app.patch('/todos/:id', (req, res) => {
  const id = Number.parseInt(req.params.id, 10);
  const todo = todos.find((item) => item.id === id);

  if (!todo) {
    return res.status(404).json({ message: 'Todo not found' });
  }

  if (req.body.task !== undefined) {
    if (typeof req.body.task !== 'string' || req.body.task.trim() === '') {
      return res.status(400).json({ error: 'The task field must be a non-empty string' });
    }
    todo.task = req.body.task.trim();
  }

  if (req.body.completed !== undefined) {
    if (typeof req.body.completed !== 'boolean') {
      return res.status(400).json({ error: 'The completed field must be a boolean' });
    }
    todo.completed = req.body.completed;
  }

  return res.status(200).json(todo);
});

app.delete('/todos/:id', (req, res) => {
  const id = Number.parseInt(req.params.id, 10);
  const initialLength = todos.length;
  todos = todos.filter((todo) => todo.id !== id);

  if (todos.length === initialLength) {
    return res.status(404).json({ message: 'Todo not found' });
  }

  return res.status(204).send();
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Request body must contain valid JSON' });
  }

  return res.status(500).json({ error: 'Server error' });
});

if (require.main === module) {
  const PORT = process.env.PORT || 3002;
  app.listen(PORT, () => console.log('Server on port ' + PORT));
}

module.exports = app;
