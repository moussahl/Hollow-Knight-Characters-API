const User = require("../data/models/user");
const { hashPassword, comparePassword } = require("../util/hashPassword");
const { generateToken } = require("../util/jwtUtils");

const signup = async (req, res) => {
  const { username, email, password, role } = req.body || {};

  if (!username || !email || !password)
    return res.json({ message: "username, email and password are required" });

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.json({ message: "email exist already" });
    const hashed = await hashPassword(password);
    const user = await User.create({ username, email, password: hashed, role });

    const payload = {
      id: user._id,
      email: user.email,
      role: user.role,
    };
    const token = generateToken(payload);

    res.status(200).json({ message: "User created successfully", token });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating user", error: error.message });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password)
    return res.json({ message: "email and password are required" });
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });
    const isMatch = await comparePassword(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid credentials" });
    const payload = {
      id: user._id,
      email: user.email,
      role: user.role,
    };
    const token = generateToken(payload);

    res.status(200).json({ message: "Login successful", token });
  } catch (error) {
    res.status(500).json({ message: "Error logging in", error: err.message });
  }
};

const getAllusers = async (req, res) => {
  const users = await User.find();
  if (!users) return res.json({ message: "there i no users found" });
  res.json({ users });
};

const getCurrentUser = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId);

    if (!user) return res.json({ message: "User not found" });

    res.json(user);
  } catch (error) {
    res.json({ message: "Server error", error: error });
  }
};

const getUserById = async (req, res) => {
  const userId = req.params.id;
  if (!userId) return res.json({ message: "ID is required" });

  const user = await User.findById(userId);
  if (!user) return res.json({ message: "User not found" });

  res.json(user);
};

const updateOwnAccount = async (req, res) => {
  const userId = req.user.id;
  if (!userId) {
    return res.status(400).json({ message: "User ID is required in the URL." });
  }

  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).json({ message: "Request body cannot be empty." });
  }

  const allowedUpdates = ["username", "email", "password"];

  const updates = Object.keys(req.body);

  const isValidoperation = updateOwnAccount.every((fields) =>
    allowedUpdates.includes(fields)
  );

  if (!!isValidoperation) {
    return res.status(400).json({ message: "Invalid update fields!" });
  }

  try {
    const user = await User.findById(userId);
    if (!userId) return res.status(400).json({ message: "User not find" });

    for (const key of updates) {
      if (key === "password") {
        user.password = hashPassword(req.body.password);
      } else {
        user[key] = req.body[key];
      }
    }

    await user.save();
    const userObj = user.toObject();
    delete userObj.password;
    res.status(200).json(userObj);
  } catch (error) {
    res.status(505).json({ message: "Failed to update user", error });
  }
};

const updateUserByAdmin = async (req, res) => {
  const userId = req.params.id;

  if (!userId) {
    return res.status(400).json({ message: "User ID is required in the URL." });
  }

  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).json({ message: "Request body cannot be empty." });
  }

  const allowedUpdates = ["username", "email", "password", "role"];
  const updates = Object.keys(req.body);

  const isValidOperation = updates.every((field) =>
    allowedUpdates.includes(field)
  );
  if (!isValidOperation) {
    return res.status(400).json({ message: "Invalid update fields!" });
  }

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    // Apply updates
    for (const key of updates) {
      if (key === "password") {
        user.password = hashPassword(req.body.password);
        user[key] = req.body[key];
      }
    }

    await user.save();
    const userObj = user.toObject();
    // delete password from user object to send it in response
    delete userObj.password;

    res
      .status(200)
      .json({ message: "User updated successfully", user: userObj });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to update user", error: error.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;
    if (!userId)
      return res.status(400).json({ message: "User ID is required" });
    const user = await User.findByIdAndDelete(userId);
    if (!user) return res.json({ message: "user not found" });

    res.json({ message: "user deleted succesfully", user });
  } catch (error) {
    res.json({ error });
  }
};

module.exports = {
  signup,
  login,
  getAllusers,
  getCurrentUser,
  getUserById,
  updateOwnAccount,
  updateUserByAdmin,
  deleteUser,
};
