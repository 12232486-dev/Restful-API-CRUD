const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = async (req, res, next) => {
  try {
    const { name, email, password, age, role } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      age,
      role
    });

    res.status(201).json({
      message: "User registered successfully"
    });

  } catch (error) {
    next(error);
  }
};





const login = async (req, res, next) => {
  try {

    const { email, password } = req.body;

    console.log("Body:", req.body);

    const user = await User.findOne({ email });

    console.log("User:", user);

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const token = jwt.sign(
      { id: user._id 
      
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "Login successful",
      user: {
            id: user._id,
            name: user.name,
            email: user.email
           },
      token
    });

  } catch (error) {
    next(error);
  }
};

module.exports = { register, login };