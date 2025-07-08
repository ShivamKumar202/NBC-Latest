const constants = require("../src/constants/index");

const verifyFrontendToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const rawToken = authHeader && authHeader.split(' ')[1];
  const token = rawToken?.trim().replace(/^["';]+|["';]+$/g, '');

  if (token !== constants.FRONTEND_STATIC_TOKEN) {
    return res.status(403).json({ message: 'Forbidden: Invalid access token' });
  }

  next();
};

module.exports = verifyFrontendToken;