// Point this at your deployed backend URL once it's live, e.g.:
// const API_BASE = 'https://your-app-name.azurewebsites.net/api';
const API_BASE = window.API_BASE || 'http://localhost:3000/api';

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const status = document.getElementById('api-status');

async function fetchTodos() {
  try {
    const res = await fetch(`${API_BASE}/todos`);
    const todos = await res.json();
    render(todos);
    status.textContent = `Connected to API at ${API_BASE}`;
  } catch (err) {
    status.textContent = `Could not reach API at ${API_BASE} — is it running?`;
  }
}

function render(todos) {
  list.innerHTML = '';
  for (const todo of todos) {
    const li = document.createElement('li');
    li.className = 'todo-item' + (todo.done ? ' done' : '');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.done;
    checkbox.addEventListener('change', () => toggleTodo(todo.id, checkbox.checked));

    const text = document.createElement('span');
    text.className = 'todo-text';
    text.textContent = todo.text;

    const del = document.createElement('button');
    del.className = 'todo-delete';
    del.textContent = '✕';
    del.addEventListener('click', () => deleteTodo(todo.id));

    li.append(checkbox, text, del);
    list.appendChild(li);
  }
}

async function addTodo(text) {
  await fetch(`${API_BASE}/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });
  fetchTodos();
}

async function toggleTodo(id, done) {
  await fetch(`${API_BASE}/todos/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ done }),
  });
  fetchTodos();
}

async function deleteTodo(id) {
  await fetch(`${API_BASE}/todos/${id}`, { method: 'DELETE' });
  fetchTodos();
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  addTodo(text);
});

fetchTodos();
