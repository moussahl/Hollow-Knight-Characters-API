const mongoose = require("mongoose");

const characterSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    required: true,
  },

  location: {
    type: String,
    required: true,
  },
 
},{ timestamps: true });

// create name of my model in the code +  actual name in my MongoDB (Third parameter)
const characterModel = mongoose.model("character", characterSchema, "hollow_knight_characters");

module.exports = characterModel;
