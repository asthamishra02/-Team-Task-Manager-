const { createTask, getTasks, updateTask } = require("../models/taskModel");

exports.createTask = async (req, res) => {
  const { title, projectId, userId, dueDate } = req.body;
  const task = await createTask(title, projectId, userId, dueDate);
  res.json(task);
};

exports.getTasks = async (req, res) => {
  const tasks = await getTasks(req.query.projectId);
  res.json(tasks);
};

exports.updateTask = async (req, res) => {
  const task = await updateTask(req.params.id, req.body.status);
  res.json(task);
};