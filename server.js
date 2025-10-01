require("dotenv").config(); // Load environment variables

const express = require("express");
const cors = require("cors");

const connectToDB = require("./data/connectToDB");
const authRoutes = require("./routes/authRoutes");
const namesRouter = require("./routes/characterRoutes");
const insertCharactersRouter = require("./insertCharactersOnce");

const app = express();
const port = process.env.PORT || 3000;

// === MIDDLEWARES ===

app.use(cors()); // Allow all
app.use(express.json()); // parse to json

app.use((req, res, next) => {
  console.log(
    `${req.method} request to ${req.path} at ${new Date().toUTCString()}`
  );
  next();
});

// === ROUTES ===
app.use("/auth", authRoutes);
app.use("/api", namesRouter);
app.use("/insertManyCharacters", insertCharactersRouter);

// === 404 HANDLER ===
app.use((req, res) => {
  res.status(404).json({ message: "URL not found" });
});

// === START SERVER ===
async function startServer() {
  try {
    await connectToDB(process.env.DATABASE_URL);

    app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Error starting server:", error);
    process.exit(1);
  }
}

startServer();
