const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'employees.json');

app.use(express.json());

function readEmployees() {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

function writeEmployees(employees) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(employees, null, 2));
}


app.post('/employees', (req, res) => {
  const { firstName, lastName, email, gender, jobTitle, department } = req.body;

  if (!firstName || !lastName || !email) {
    return res.status(400).json({ message: 'firstName, lastName, and email are required' });
  }

  const employees = readEmployees();

  const newId = employees.length ? employees[employees.length - 1].id + 1 : 1;

  const newEmployee = {
    id: newId,
    firstName,
    lastName,
    email,
    gender,
    jobTitle,
    department
  };

  employees.push(newEmployee);
  writeEmployees(employees);

  res.status(201).json(newEmployee);
});

app.get('/employees', (req, res) => {
  const employees = readEmployees();
  res.json(employees);
});


app.get('/employees/:id', (req, res) => {
  const employees = readEmployees();
  const id = parseInt(req.params.id);
  const employee = employees.find(e => e.id === id);

  if (!employee) {
    return res.status(404).json({ message: 'Employee not found' });
  }

  res.json(employee);
});


app.put('/employees/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const employees = readEmployees();
  const index = employees.findIndex(e => e.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Employee not found' });
  }

  const { firstName, lastName, email, gender, jobTitle, department } = req.body;

  employees[index] = {
    id,
    firstName: firstName || employees[index].firstName,
    lastName: lastName || employees[index].lastName,
    email: email || employees[index].email,
    gender: gender || employees[index].gender,
    jobTitle: jobTitle || employees[index].jobTitle,
    department: department || employees[index].department
  };

  writeEmployees(employees);
  res.json(employees[index]);
});


app.delete('/employees/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const employees = readEmployees();
  const filtered = employees.filter(e => e.id !== id);

  if (filtered.length === employees.length) {
    return res.status(404).json({ message: 'Employee not found' });
  }

  writeEmployees(filtered);
  res.json({ message: `Employee ${id} deleted` });
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
