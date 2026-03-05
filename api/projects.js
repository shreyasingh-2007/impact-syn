import mongoose from "mongoose";

const MONGO_URI = process.env.MONGO_URI;

if (!mongoose.connections[0].readyState) {
  await mongoose.connect(MONGO_URI);
}

const projectSchema = new mongoose.Schema({
  title: String,
  company: String,
  stipend: Number,
  description: String,
});

const Project = mongoose.models.Project || mongoose.model("Project", projectSchema);

export default async function handler(req, res) {

  if (req.method === "GET") {
    const projects = await Project.find();
    res.status(200).json(projects);
  }

  if (req.method === "POST") {
    const newProject = new Project(req.body);
    await newProject.save();
    res.status(201).json(newProject);
  }

}