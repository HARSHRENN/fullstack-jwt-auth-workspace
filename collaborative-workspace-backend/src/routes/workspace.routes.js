const express = require("express");
const router = express.Router();
const Workspace = require("../models/Workspace");
const authMiddleware = require("../../middleware/auth.middleware");

/**
 * CREATE WORKSPACE
 */
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({
        message: "Workspace name required",
      });
    }

    const workspace = await Workspace.create({
      name,
      ownerEmail: req.user.email,
      members: [req.user.email],
    });

    return res.status(201).json({
      message: "Workspace created successfully",
      workspace,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to create workspace",
      error: error.message,
    });
  }
});

/**
 * GET MY WORKSPACES
 */
router.get("/", authMiddleware, async (req, res) => {
  try {
    const workspaces = await Workspace.find({
      members: req.user.email,
    });

    return res.status(200).json(workspaces);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch workspaces",
      error: error.message,
    });
  }
});

module.exports = router;
