const validateEmail = require("../utils/validateEmail");

const validateUser = (req, res, next) => {
  const { name, email, password, age } = req.body;

  if (!name || !email || !password || !age) {
    return res.status(400).json({
      message: "All fields (name, email, password, age) are required"
    });
  }

  if (!validateEmail(email)) {
    return res.status(400).json({
      message: "Invalid email format"
    });
  }

  if (password.length < 6) {
    return res.status(400).json({
      message: "Password must be at least 6 characters"
    });
  }

  if (isNaN(age) || age <= 0) {
    return res.status(400).json({
      message: "Age must be a positive number"
    });
  }

  next();
};
module.exports = validateUser;
