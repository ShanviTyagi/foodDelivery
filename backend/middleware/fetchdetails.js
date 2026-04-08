require("dotenv").config();
const jwt = require('jsonwebtoken');

const jwtSecret = process.env.JWT_SECRET || "dev_jwt_secret_change_me";

const getTokenFromRequest = (req) => {
  const fromAuthHeader = req.header('auth-token') || req.header('x-auth-token');
  const authorization = req.header('authorization');
  const fromBearer = authorization && authorization.startsWith('Bearer ')
    ? authorization.slice(7).trim()
    : null;
  const fromBody = req.body && typeof req.body === 'object' ? req.body.authToken : null;
  const fromQuery = req.query ? req.query.authToken : null;

  return fromAuthHeader || fromBearer || fromBody || fromQuery || null;
};

const fetch = (req, res, next) => {
  const token = getTokenFromRequest(req);

  if (!token) {
    return res.status(401).json({
      error: "Invalid Auth Token",
      message: "Pass token in auth-token header, Authorization bearer token, body.authToken, or ?authToken=..."
    });
  }

  try {
    const data = jwt.verify(token, jwtSecret);
    req.user = data.user;
    return next();
  } catch (error) {
    return res.status(401).json({ error: "Invalid Auth Token" });
  }
};

module.exports = fetch;
