const express = require("express");
const mongoose = require("mongoose");
const Task = require("../models/Task");

const router = express.Router();

// Only these fields may be written by clients
const pick = (body) => {
  const allowed = ["title", "description", "isCompleted", "dueDate"];
  const data = {};
  allowed.forEach((key) => {
    if (body && body[key] !== undefined) data[key] = body[key];
  });
  return data;
};

const validId = (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ error: "Task not found" });
  }
  next();
};

// CREATE
router.post("/", async (req, res, next) => {
  try {
    const task = await Task.create(pick(req.body));
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
});

// READ ALL (optional ?completed=true|false)
router.get("/", async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.completed !== undefined) {
      filter.isCompleted = req.query.completed === "true";
    }
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (err) {
    next(err);
  }
});

// READ ONE
router.get("/:id", validId, async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.status(200).json(task);
  } catch (err) {
    next(err);
  }
});

// UPDATE
router.patch("/:id", validId, async (req, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, pick(req.body), {
      new: true,
      runValidators: true,
    });
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.status(200).json(task);
  } catch (err) {
    next(err);
  }
});

// DELETE
router.delete("/:id", validId, async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.status(200).json({ message: "Task deleted successfully" });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
