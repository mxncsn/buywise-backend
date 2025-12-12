const express = require("express");
const router = express.Router();
const ProjectLog = require("../models/ProjectLog");

// --------------------------------------
// GET ALL PROJECTS (READ)
// --------------------------------------
router.get("/", async (req, res) => {
  try {
    const projects = await ProjectLog.find().sort({ createdAt: -1 });
    res.status(200).json(projects);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch projects" });
  }
});

// --------------------------------------
// CREATE PROJECT (POST)
// --------------------------------------
router.post("/", async (req, res) => {
  try {
    const newProject = await ProjectLog.create(req.body);
    res.status(201).json(newProject);
  } catch (err) {
    res.status(500).json({ error: "Failed to create project" });
  }
});

// --------------------------------------
// UPDATE PROJECT (PATCH)
// --------------------------------------
router.patch("/:id", async (req, res) => {
  try {
    const updated = await ProjectLog.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    res.status(200).json(updated);
  } catch (err) {
    res.status(500).json({ error: "Failed to update project" });
  }
});

// --------------------------------------
// DELETE PROJECT
// --------------------------------------
router.delete("/:id", async (req, res) => {
  try {
    await ProjectLog.findByIdAndDelete(req.params.id);
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: "Failed to delete project" });
  }
});

module.exports = router;
