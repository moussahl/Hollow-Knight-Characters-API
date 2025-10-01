const { verifyToken } = require("../util/jwtUtils"); // assuming verifyToken is a function to verify JWT
const User = require("../data/models/user")

function authenticateJWT(req, res, next) {
  // Get the Authorization header from the incoming request
  const authHeader = req.headers['authorization']; // 'authorization' is case-insensitive in HTTP headers
  
  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  // Check if the Authorization header starts with "Bearer "
  if (!authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Invalid token format. Use Bearer token." });
  }

  // Extract the token part (the second part after "Bearer ")
  const token = authHeader.split(" ")[1];

  try {
    // Verify the token (using your verifyToken function)
    const decoded = verifyToken(token);

    // Attach the decoded user info to the request object for use in subsequent routes
    req.user = decoded;

    // Move to the next middleware or route handler
    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
}

module.exports = authenticateJWT;


/* const { verifyToken } = require("../util/jwtUtils");

function authenticateJWT(req, res, next) {
  const authHeader = req.headers.authorization; // Use "authorization" (lowercase "a")

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" }); // Status code should be 401 for unauthorized
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = verifyToken(token); // Assuming verifyToken is a function that validates the token
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
}

module.exports = authenticateJWT; */
/* 
const { verifyToken } = require("../util/jwtUtils");

function authenticateJWT(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(404).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
}

module.exports = authenticateJWT;
 */


