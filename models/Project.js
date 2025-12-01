const mongoose = require('mongoose');
const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  tags: [String],
  repoUrl: String,
  demoUrl: String,
  thumbnail: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: Date
});
module.exports = mongoose.model('Project', ProjectSchema);
