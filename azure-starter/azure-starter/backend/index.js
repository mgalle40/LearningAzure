const express = require('express');
const cors = require('cors');

const app = express();

// Azure App Service (Linux) sets process.env.PORT for you.
// Locally it falls back to 3000.
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// In-memory data store (swap for Azure Database for PostgreSQL / Azure SQL later — see README)
let todos = [
  { id: 1, text: 'Deploy this API to Azure App Service', done: false },
  { id: 2, text: 'Deploy the frontend to Azure Static Web Apps', done: false },
  { id: 3, text: 'Wire up CI/CD with GitHub Actions', done: false },
];
let nextId = 4;

// Health check — useful for confirming the app is alive after deployment
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/todos', (req, res) => {
  res.json(todos);
});

app.post('/api/todos', (req, res) => {
  const { text } = req.body;
  if (!text || typeof text !== 'string' || !text.trim()) {
    return res.status(400).json({ error: 'text is required' });
  }
  const todo = { id: nextId++, text: text.trim(), done: false };
  todos.push(todo);
  res.status(201).json(todo);
});

app.patch('/api/todos/:id', (req, res) => {
  const todo = todos.find((t) => t.id === Number(req.params.id));
  if (!todo) return res.status(404).json({ error: 'not found' });
  if (typeof req.body.done === 'boolean') todo.done = req.body.done;
  if (typeof req.body.text === 'string') todo.text = req.body.text;
  res.json(todo);
});

app.delete('/api/todos/:id', (req, res) => {
  const before = todos.length;
  todos = todos.filter((t) => t.id !== Number(req.params.id));
  if (todos.length === before) return res.status(404).json({ error: 'not found' });
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`API listening on port ${PORT}`);
});
