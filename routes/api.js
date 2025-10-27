const express = require('express');
const router = express.Router();
const Project = require('../models/project.js');
const Skill = require('../models/skill.js');

// API endpoints returning JSON arrays
router.get('/projects', async (req, res) => {
  const projects = await Project.find().sort({ createdAt: -1 });
  res.json(projects);
});

router.get('/skills', async (req, res) => {
  const skills = await Skill.find().sort({ level: -1 });
  res.json(skills);
});

// Single item endpoints (optional, useful later)
router.get('/projects/:id', async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ error: 'Not found' });
  res.json(project);
});

router.get('/skills/:id', async (req, res) => {
  const skill = await Skill.findById(req.params.id);
  if (!skill) return res.status(404).json({ error: 'Not found' });
  res.json(skill);
});

module.exports = router;
