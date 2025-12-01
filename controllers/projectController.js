const Project = require('../models/Project');

exports.listProjects = async (req, res) => {
  const projects = await Project.find().sort({ createdAt: -1 }).lean();
  res.json({ ok: true, projects });
};

exports.createProject = async (req, res) => {
  try{
    const data = req.body;
    const p = new Project(data);
    await p.save();
    res.json({ ok: true, project: p });
  } catch(err){ console.error(err); res.status(500).json({ error: 'Cannot create' }); }
};

exports.updateProject = async (req, res) => {
  try{
    const id = req.params.id;
    const data = req.body;
    const p = await Project.findByIdAndUpdate(id, data, { new: true });
    res.json({ ok: true, project: p });
  } catch(err){ console.error(err); res.status(500).json({ error: 'Cannot update' }); }
};

exports.deleteProject = async (req, res) => {
  try{
    const id = req.params.id;
    await Project.findByIdAndDelete(id);
    res.json({ ok: true });
  } catch(err){ console.error(err); res.status(500).json({ error: 'Cannot delete' }); }
};
