const express = require("express");
const app = express();

// Middleware (optional)
app.use(express.json());

// Default route
app.get("/", (req, res) => {
  res.send("Welcome to the Base Express App!");
});

// /home route
app.get("/home", (req, res) => {
  res.send("<h1>Welcome to the Dashboard!</h1><p>This is your home route.</p>");
});

// Start the server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
