// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb+srv://impactadmin:Impact123@cluster0.8xdmkj7.mongodb.net/impactsync?retryWrites=true&w=majority")
.then(() => console.log("MongoDB Atlas Connected"))
.catch(err => console.log(err));

// Project schema & model
const projectSchema = new mongoose.Schema({
  title: String,
  company: String,
  stipend: Number,
  description: String
});

const Project = mongoose.model('Project', projectSchema);

// API route to get all projects
app.get('/projects', async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Insert a sample project if collection is empty
async function addSampleProject() {
  const count = await Project.countDocuments();
  if(count === 0) {
    await Project.create({
      title: "Frontend Intern",
      company: "StartupX",
      stipend: 5000,
      description: "Work on React based projects"
    });
    console.log("Sample project added!");
  }
}
addSampleProject();

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});