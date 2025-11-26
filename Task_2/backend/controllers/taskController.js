const Task = require("../models/Task");

// Create Task
exports.createTask = async (req, res) => {
  try {
    const { title, description, assignedTo, deadline } = req.body;

    const task = await Task.create({
      title,
      description,
      assignedTo,
      deadline,
      createdBy: req.user._id
    });

    res.status(201).json({ message: "Task created successfully", task });
  } catch (err) {
    console.error("Create Task Error:", err.message);
    res.status(500).json({ message: err.message });
  }
};

// Get tasks for logged-in user
exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      $or: [{ createdBy: req.user._id }, { assignedTo: req.user._id }]
    }).populate("assignedTo", "name email");

    res.json({ tasks });
  } catch (err) {
    console.error("Get Tasks Error:", err.message);
    res.status(500).json({ message: err.message });
  }
};

// Update task status
exports.updateStatus = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.taskId,
      { status: req.body.status },
      { new: true }
    );

    res.json({ task });
  } catch (err) {
    console.error("Update Status Error:", err.message);
    res.status(500).json({ message: err.message });
  }
};

// Delete task
exports.deleteTask = async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.taskId);
    res.json({ message: "Task deleted successfully" });
  } catch (err) {
    console.error("Delete Task Error:", err.message);
    res.status(500).json({ message: err.message });
  }
};
