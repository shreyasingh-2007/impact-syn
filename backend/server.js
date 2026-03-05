// server.js

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());


// MongoDB Connection
mongoose.connect("mongodb+srv://impactadmin:Impact123@cluster0.8xdmkj7.mongodb.net/impactsync?retryWrites=true&w=majority")
.then(async () => {
  console.log("MongoDB Atlas Connected");

  // Insert sample project if empty
  const count = await Project.countDocuments();
  if (count === 0) {
    await Project.create({
      title: "Frontend Intern",
      company: "StartupX",
      stipend: 5000,
      description: "Work on React based projects"
    });
    console.log("Sample project added!");
  }

})
.catch(err => console.log(err));


// Project Schema
const projectSchema = new mongoose.Schema({
  title: String,
  company: String,
  stipend: Number,
  description: String
});

const Project = mongoose.model('Project', projectSchema);


// Root Route (to avoid Not Found error)
app.get('/', (req, res) => {
  res.send("ImpactSync Backend Running 🚀");
});


// API Route
app.get('/projects', async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});