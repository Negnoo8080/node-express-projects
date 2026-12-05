const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Allow JSON and form data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Path constants
const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_FILE = path.join(__dirname, 'tasks.json');

// Serve static assets for BOTH "/" and "/task"
app.use(express.static(PUBLIC_DIR));
app.use('/task', express.static(PUBLIC_DIR));

// UI route – serve index.html for BOTH "/" and "/task"
function sendIndex(req, res) {
  res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
}
app.get('/', sendIndex);
app.get('/task', sendIndex);

// Read tasks safely
function readTasks() {
  if (!fs.existsSync(DATA_FILE)) return [];
  const data = fs.readFileSync(DATA_FILE, 'utf8');
  if (!data.trim()) return [];
  try {
    return JSON.parse(data);
  } catch (err) {
    console.error('Error parsing tasks.json:', err);
    return [];
  }
}

// Write tasks
function writeTasks(tasks) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2));
}

/* =============== API HANDLERS =============== */

function getAllTasks(req, res) {
  const tasks = readTasks();
  res.json(tasks);
}

function getTaskById(req, res) {
  const tasks = readTasks();
  const task = tasks.find(t => t.id == req.params.id);
  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }
  res.json(task);
}

function createTask(req, res) {
  const { title, description, status, dueDate } = req.body;

  if (!title || !description) {
    return res.status(400).json({ message: 'Title and description are required.' });
  }

  const tasks = readTasks();
  const newTask = {
    id: tasks.length ? tasks[tasks.length - 1].id + 1 : 1,
    title,
    description,
    status: status || 'pending',
    dueDate: dueDate || null
  };

  tasks.push(newTask);
  writeTasks(tasks);
  res.status(201).json(newTask);
}

function updateTask(req, res) {
  const tasks = readTasks();
  const index = tasks.findIndex(t => t.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: 'Task not found' });
  }

  const { title, description, status, dueDate } = req.body;

  tasks[index] = {
    id: tasks[index].id,
    title: title ?? tasks[index].title,
    description: description ?? tasks[index].description,
    status: status ?? tasks[index].status,
    dueDate: dueDate ?? tasks[index].dueDate
  };

  writeTasks(tasks);
  res.json(tasks[index]);
}

function deleteTask(req, res) {
  const tasks = readTasks();
  const filtered = tasks.filter(t => t.id != req.params.id);

  if (filtered.length === tasks.length) {
    return res.status(404).json({ message: 'Task not found' });
  }

  writeTasks(filtered);
  res.json({ message: 'Task deleted' });
}

/* =============== API ROUTES =============== */
/* We mount EACH handler for both base paths:
   - /tasks        (localhost or root)
   - /task/tasks   (when UI is at /task)     */

// GET all
app.get('/tasks', getAllTasks);
app.get('/task/tasks', getAllTasks);

// GET one
app.get('/tasks/:id', getTaskById);
app.get('/task/tasks/:id', getTaskById);

// CREATE
app.post('/tasks', createTask);
app.post('/task/tasks', createTask);

// UPDATE
app.put('/tasks/:id', updateTask);
app.put('/task/tasks/:id', updateTask);

// DELETE
app.delete('/tasks/:id', deleteTask);
app.delete('/task/tasks/:id', deleteTask);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
