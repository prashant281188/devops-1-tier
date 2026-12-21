
const service = require("../services/task.service");

exports.getAll = (req, res) => {
  res.json({ success: true, data: service.getAllTasks() });
};

exports.getById = (req, res) => {
  const task = service.getTaskById(Number(req.params.id));

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  res.json({ success: true, data: task });
};

exports.create = (req, res) => {
  const { title, description } = req.body;

  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({
      success: false,
      message: "Title is required"
    });
  }

  const task = service.createTask({ title, description });

  res.status(201).json({ success: true, data: task });
};

exports.update = (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({
      success: false,
      message: "Invalid task ID"
    });
  }

  const { title, description, completed } = req.body;

  if (
    (title !== undefined && (typeof title !== "string" || !title.trim())) ||
    (description !== undefined && typeof description !== "string") ||
    (completed !== undefined && typeof completed !== "boolean")
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid task data"
    });
  }

  const task = service.updateTask(id, req.body);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  res.json({ success: true, data: task });
};

exports.remove = (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({
      success: false,
      message: "Invalid task ID"
    });
  }

  if (!service.deleteTask(id)) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  res.json({ success: true, message: "Task deleted successfully" });
};

