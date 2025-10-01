/* const express = require("express");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const { generateToken, verifyToken } = require("../util/jwtUtils");
const authenticateJWT = require("../middlewares/authMiddleware");

const router = express.Router();
dotenv.config();

user1password = process.env.USER1PASSWORD;
user2password = process.env.USER2PASSWORD;

const users = [
  {
    id: 1,
    username: "user1",
    password: user1password, // 'password123'
    role: "user",
  },
  {
    id:2,
    username: "user2",
    password: user2password, // 'password123'
    role: "admin"
  }
];

router.get("/protected", authenticateJWT, (req, res) => {
  res.json({ message: "this is protected route" });
});

router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = users.find((u) => u.username === username);

  if (!user) {
    return res.status(404).json({ messsage: "User not found" });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(404).json({ message: "Invalid password" });
  }

  const payload = { id: user.id, username: user.username, role: user.role };

  const token = generateToken(payload);

  res.status(200).json({ message: "password is correct", token });
});

module.exports = router; */

const express = require("express");
const router = express.Router();
const {
  signup,
  login,
  getAllusers,
  getCurrentUser,
  getUserById,
  updateOwnAccount,
  updateUserByAdmin,
  deleteUser,
} = require("../controllers/authController");
const authenticateJWT = require("../middlewares/authMiddleware");
const authorizeRole = require("../middlewares/authorizeRole");

// Get all users only admin
router.get("/users", authenticateJWT, authorizeRole("admin"), getAllusers);

// Get current user
router.get("/users/me", authenticateJWT, getCurrentUser);

//Get ser by id only admins

router.get("/users/:id", authenticateJWT, authorizeRole("admin"), getUserById);

// User updates own info (partial)
router.patch("/users/me", authenticateJWT, updateOwnAccount);

// Admin updates any user (partial)
router.patch(
  "/users/:id",
  authenticateJWT,
  authorizeRole("admin"),
  updateUserByAdmin
);

// Delete user by id
router.delete(
  "/users/:id",
  authenticateJWT,
  authorizeRole("admin"),
  deleteUser
);

// signup
router.post("/signup", signup);
// login
router.post("/login", login);

module.exports = router;
