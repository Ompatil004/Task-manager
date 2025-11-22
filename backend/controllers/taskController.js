const Task = require("../models/Task");

exports.getTasks = async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
};

exports.createTask = async (req, res) => {
  const task = new Task({ title: req.body.title });
  await task.save();
  res.json(task);
};

exports.updateTask = async (req, res) => {
  const updateData = {};
  if (req.body.completed !== undefined) {
    updateData.completed = req.body.completed;
  }
  if (req.body.title !== undefined) {
    updateData.title = req.body.title;
  }

  const task = await Task.findByIdAndUpdate(
    req.params.id,
    updateData,
    { new: true }
  );
  res.json(task);
};

exports.deleteTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Task deleted" });
};
