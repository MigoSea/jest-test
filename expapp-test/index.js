const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

let todos = [
  { id: 1, task: "Learn Jest" },
  { id: 2, task: "Build API" }
];

// Root route
app.get("/", (req, res) => {
  res.send("Hello World");
});

// Get all todos
app.get("/todo", (req, res) => {
  res.json(todos);
});

// Get a single todo by id
app.get("/todo/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find(t => t.id === id);
  if (!todo) {
    return res.status(404).send("Todo not found");
  }
  res.json(todo);
});

// Start server only if this module is run directly (not when imported)
if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

module.exports = app;
