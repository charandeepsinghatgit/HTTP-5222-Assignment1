const express = require('express');
const router = express.Router();
const Project = require('../models/project.js');
const Skill = require('../models/skill.js');

// Admin - Projects: list + create
router.get('/projects', async (req, res) => {
  const projects = await Project.find().sort({ createdAt: -1 });
  res.render('admin_projects', { projects });
});

router.post('/projects', async (req, res) => {
  const { title, description, tech, url, year, thumbnail } = req.body;
  const techArray = tech ? tech.split(',').map(s => s.trim()).filter(Boolean) : [];
  try {
    await Project.create({ title, description, tech: techArray, url, year, thumbnail });
    res.redirect('/admin/projects');
  } catch (err) {
    res.status(400).send('Error creating project: ' + err.message);
  }
});

// Update project
router.put('/projects/:id', async (req, res) => {
  try {
    const { title, description, tech, url, year, thumbnail } = req.body;
    const techArray = tech ? tech.split(',').map(s => s.trim()).filter(Boolean) : [];
    await Project.findByIdAndUpdate(req.params.id, { title, description, tech: techArray, url, year, thumbnail });
    res.redirect('/admin/projects');
  } catch (err) {
    res.status(400).send(err.message);
  }
});

// Delete project
router.delete('/projects/:id', async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.redirect('/admin/projects');
  } catch (err) {
    res.status(400).send(err.message);
  }
});


// Admin - Skills
router.get('/skills', async (req, res) => {
  const skills = await Skill.find().sort({ level: -1, name: 1 });
  res.render('admin_skills', { skills });
});

router.post('/skills', async (req, res) => {
  const { name, category, level, description } = req.body;
  try {
    await Skill.create({ name, category, level: Number(level), description });
    res.redirect('/admin/skills');
  } catch (err) {
    res.status(400).send(err.message);
  }
});

router.put('/skills/:id', async (req, res) => {
  const { name, category, level, description } = req.body;
  try {
    await Skill.findByIdAndUpdate(req.params.id, { name, category, level: Number(level), description });
    res.redirect('/admin/skills');
  } catch (err) {
    res.status(400).send(err.message);
  }
});

router.delete('/skills/:id', async (req, res) => {
  try {
    await Skill.findByIdAndDelete(req.params.id);
    res.redirect('/admin/skills');
  } catch (err) {
    res.status(400).send(err.message);
  }
});

module.exports = router;
