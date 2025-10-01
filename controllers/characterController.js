const characterModel = require("../data/models/character");
const mongoose = require("mongoose");

// Get characters by page
const getCharacters = async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  console.log(page, limit);

  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;

  const totalDocuments = await characterModel.countDocuments(); //return the document number
  const totalPages = Math.ceil(totalDocuments / limit);

  if (page > totalPages) {
    return res.status(404).json({
      error: "Page not found",
      message: `Requested page ${page} exceeds total available pages ${totalPages}`,
    });
  }

  try {
    const AllCharacters = await characterName.find();

    if (!AllCharacters)
      return res.status(404).json({ message: "characters not found" });

    const result = AllCharacters.slice(startIndex, endIndex);
    res.status(200).json(result);
  } catch (error) {
    res.status(404).json(error);
  }
};

// Get name by ID

const getCharacterByID = async (req, res) => {
  const { id } = req.params;
  const name = await characterName.findById(id);

  if (!name) return res.json({ message: "User not found" });
  res.json(name);
};

// create new name

const createCharacter = async (req, res) => {
  try {
    const { name, role, location } = req.body || {};

    // Validate that `name` exists and is not empty
    if (!name || !role || !location) {
      return res.status(400).json({
        message: "name and role and location are required and cannot be empty.",
      });
    }

    // Save to MongoDB
    const savedName = await characterName.create({ name, role, location });

    res.status(201).json({
      message: "character created successfully",
      data: savedName,
    });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Error in creating character", error: error.message });
  }
};

// update name

const updateCharacterByID = async (req, res) => {
  const { id } = req.params;

  // Validate ObjectId
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid ID format" });
  }

  const { name, location, role } = req.body || {};
  if (!updatedName) {
    return res.json({
      message: "name and role and location are required and cannot be empty.",
    });
  }

  try {
    const name = await characterName.findByIdAndUpdate(id, updatedName, {
      new: true,
    });

    if (!name) {
      return res.status(404).json({ message: "Name not found with this ID" });
    }

    res.json({
      message: "Name updated successfully",
      name,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

const deleteCharacterByID = async (req, res) => {
  const id = req.params.id;

  // Validate ObjectId
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid ID format" });
  }

  const deletedName = await characterName.findByIdAndDelete(id);
  if (!deletedName) return res.json("Name not found with this ID");

  res.json({ message: "name deleted succesfully", deletedName });
};

module.exports = {
  getCharacters,
  getCharacterByID,
  createCharacter,
  updateCharacterByID,
  deleteCharacterByID,
};
