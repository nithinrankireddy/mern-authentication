const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).send("Access denied ❌ No token");
  }

  try {
    const decoded = jwt.verify(token, "SECRET_KEY");
    req.userId = decoded.userId; // store user id
    next(); // allow request
  } catch (err) {
    return res.status(401).send("Invalid token ❌");
  }
};

module.exports = authMiddleware;
