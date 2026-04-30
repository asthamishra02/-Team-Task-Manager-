const express = require("express");
const router = express.Router();

const projectController = require("../controllers/projectController");
const auth = require("../middleware/auth"); // make sure this file exists

// Create Project (Admin only)
router.post("/", auth, projectController.createProject);

// Get All Projects
router.get("/", auth, projectController.getProjects);

module.exports = router;