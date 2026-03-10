const User = require("../models/User");


// CREATE
const createUser = async (req, res, next) => {
  try {
    const { name, email, age } = req.body;
    // exist user 
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        message: "Email already exists"
      });
    }

    const user = await User.create(newUser);

    // new user 
    const newUser = {
      name,
      email,
      age: Number(age)
    };

    

  res.status(201).json(user);
  } catch (error) {
    next(error);
  }
};

// GET ALL USERS (Pagination + Search + Filtering)

const getAllUsers = async (req, res, next) => {
  try {

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const search = req.query.search || "";
    const age = req.query.age;
    const sort = req.query.sort || "createdAt";
    const skip = (page - 1) * limit;

    const query = {};

    if (search) {
      query.name = { $regex: search, $options: "i" };
    }

    if (age) {
      query.age = Number(age);
    }

    const users = await User.find(query)
      .select("-password")
      .sort(sort)
      .skip(skip)
      .limit(limit);

    const totalUsers = await User.countDocuments(query);

    res.status(200).json({
      page,
      limit,
      totalUsers,
      totalPages: Math.ceil(totalUsers / limit),
      data: users
    });

  } catch (error) {
    next(error);
  }
};

// GET BY ID
const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};
// get the user info only 

const getMe = async (req, res, next) => {
  try {

    const user = await User.findById(req.user._id).select("-password");

    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }

    res.status(200).json(user);

  } catch (error) {
    next(error);
  }
};

// UPDATE
const updateUser = async (req, res, next) => {
  try {

    const { id } = req.params;
    const { name, email, age } = req.body;

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    // check duplicate email
    const duplicate = await User.findOne({
      email,
      _id: { $ne: id }
    });

    if (duplicate) {
      return res.status(409).json({
        message: "Email already exists"
      });
    }

    user.name = name;
    user.email = email;
    user.age = Number(age);

    await user.save();

    res.status(200).json(user);

  } catch (error) {
    next(error);
  }
};

// DELETE
const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json({
      message: "User deleted successfully"
    });

  } catch (error) {
    next(error);
  }
};


module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getMe
};