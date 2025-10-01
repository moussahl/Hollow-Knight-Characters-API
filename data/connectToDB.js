const mongoose = require("mongoose");

const connectToDB = async (url) => {
  try {
    mongoose.connect(url, {
      dbName: "backend",
    });
    console.log("connected to MongoDB");
  } catch (error) {
    console.error("MongoDB connection failed", error);
    process.exit(1);
  }
};

module.exports = connectToDB;
