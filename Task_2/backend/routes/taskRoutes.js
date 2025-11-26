const express = require("express");
const router = express.Router();
const auth = require("../middlewares/authMiddleware");
const { createTask, getTasks, updateStatus, deleteTask } = require("../controllers/taskController");

router.post("/create", auth, createTask);
router.get("/", auth, getTasks);
router.put("/:taskId", auth, updateStatus);
router.delete("/:taskId", auth, deleteTask);

module.exports = router;
