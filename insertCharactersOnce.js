const express = require("express");
const router = express.Router();
const characterModel = require("./data/models/character");
const characters = require("./hollow_knight_characters.json");

// Route to insert characters should run it once
router.post("/insert", async (req, res) => {
  try {
    const existing = await characterModel.findOne();
    if (existing)
      return res
        .status(404)
        .json({
          message:
            "Characters have already been inserted. This route can only be run once.",
        });

    const result = await characterModel.insertMany(characters);
    res.json({ message: "Characters inserted successfully", data: result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
