const express = require("express");
const router = express.Router();

const { createUser, getAllUsers ,
  getUserById, updateUser,deleteUser, getMe } = require("../controllers/userController");

const validateUser = require("../middleware/validateUser");
const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/authorizeMiddleware");

router.post("/", validateUser, createUser);
router.get("/", protect , authorize("admin"),getAllUsers);
router.get("/me", protect, getMe);
router.get("/:id", protect,authorize("admin"), getUserById);
router.put("/:id", protect,authorize("admin") , updateUser);
router.delete("/:id", protect ,authorize("admin"), deleteUser);
module.exports = router;