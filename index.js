import express from "express";

const app = express();

app.use(express.json());
// storing daata in two arrays because we are not using any database

let employees = [
  { id: 1, name: "Nikita", age: 21, position: "Software devloper" },
  { id: 2, name: "caitlynn", age: 23, position: "Business analyst" },
  { id: 3, name: "veigar", age: 27, position: "HR intern" },
];

let managers = [
  { id: 1, name: "Leigh", age: 25, department: "IT" },
  { id: 2, name: "Muller", age: 27, department: "Finance" },
  { id: 3, name: "Tyhiesha", age: 26, department: "Production" },
];

// GET all employees
app.get("/employees", (req, res) => {
  res.json(employees);
});

// GET all managers
app.get("/managers", (req, res) => {
  res.json(managers);
});

// returns single resource
app.get("/employees/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const employee = employees.find((emp) => emp.id === id);
  if (!employee) {
    return res.status(404).json({ error: "Employee not found" });
  }
  res.json(employee);
});

// creates a new employee/resource
app.post("/employees", (req, res) => {
  const newEmployee = req.body;
  newEmployee.id = employees.length + 1; // assign a new id
  employees.push(newEmployee);
  res.status(201).json(newEmployee);
});

// patch method applies partial modifications to a resource. It is used to update an existing resource with new data. In this case, we are using the PATCH method to update an employee's information based on their ID.
app.patch("/employees/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const employee = employees.find(emp => emp.id === id);
  if (!employee) {
    return res.status(404).json({ error: "Employee not found" });
  }
  Object.assign(employee, req.body);
  res.json(employee);
});

// delete method is used to remove a resource from the server. In this case, we are using the DELETE method to remove an employee from the employees array based on their ID.
app.delete('/employees/:id', (req, res) => {
  const idx = employees.findIndex(e => e.id == req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  employees.splice(idx, 1);
  res.status(204).send();
});

// MANAGERS ROUTES

// GET all managers
app.get("/managers", (req, res) => {
  res.json(managers);
});

// post method is used to create a new resource on the server. In this case, we are using the POST method to add a new manager to the managers array.
app.post("/managers", (req, res) => {
  const newManager = req.body;
  newManager.id = managers.length + 1; // assign a new id
  managers.push(newManager);
  res.status(201).json(newManager);
});

// patch method is used to apply partial modifications to a resource. In this case, we are using the PATCH method to update a manager's information based on their ID.
app.patch("/managers/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const manager = managers.find(mgr => mgr.id === id);
  if (!manager) {
    return res.status(404).json({ error: "Manager not found" });
  }
  Object.assign(manager, req.body);
  res.json(manager);
});

// delete method is used to remove a resource from the server. In this case, we are using the DELETE method to remove a manager from the managers array based on their ID.
app.delete('/managers/:id', (req, res) => {
  const idx = managers.findIndex(m => m.id == req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  managers.splice(idx, 1);
  res.status(204).send();
});

// start the server and listen on port 5050
app.listen(5050, () => {
  console.log("http://localhost:5050");
});
