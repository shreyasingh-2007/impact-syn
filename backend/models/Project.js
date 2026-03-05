const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
    title: String,
    company: String,
    stipend: Number,
    description: String
});

module.exports = mongoose.model("Project", projectSchema);