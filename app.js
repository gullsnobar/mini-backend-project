// app.js

const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const userModel = require('./models/user');

const app = express();

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/testapp1", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log(" MongoDB connected"))
.catch((err) => console.log(" MongoDB error:", err));

// Set EJS as view engine
app.set("view engine", "ejs");

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
  res.render("index");
});

app.get('/read', (req, res) => {
  res.render("read");
});

// Create user (POST route)
app.post('/create', async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const createdUser = await userModel.create({ name, email, password });
    res.send(createdUser); // You can also redirect or render a success page
  } catch (err) {
    res.status(500).send("Error creating user: " + err.message);
  }
});

// Start server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
