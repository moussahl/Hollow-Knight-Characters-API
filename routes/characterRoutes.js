const express = require("express");
const router = express.Router();

const  {
  getCharacters,
  getCharacterByID,
  createCharacter,
  updateCharacterByID,
  deleteCharacterByID,
} = require("../controllers/characterController");

const authenticateJWT = require("../middlewares/authMiddleware");
const authorizeRole = require("../middlewares/authorizeRole");

  /* Get characters by page and limit  */
  router.get("/characters", authenticateJWT, getCharacters);

/* Get one name by id */
router.get("/characters/:id", authenticateJWT, getCharacterByID);

/* create name */
router.post("/characters", authenticateJWT,  createCharacter);

/* update name */
router.put("/characters/:id", authenticateJWT, updateCharacterByID);

/* Delete name */
router.delete(
  "/characters/:id",
  authenticateJWT,
  authorizeRole("admin"),
  deleteCharacterByID
);

module.exports = router;
