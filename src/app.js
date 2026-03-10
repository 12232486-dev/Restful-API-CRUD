require("dotenv").config();

const express = require("express");
const limiter = require("./middleware/rateLimiter");
const helmet = require("helmet");
const userRoutes = require("./routes/userRoutes");
const connectDB = require("./config/db");
const authRoutes = require("./auth/authRoutes");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");
const app = express();

connectDB();

app.use(express.json()); // مهم جداً لقراءة JSON
app.use(helmet());
app.use(limiter);
app.use("/api/users", userRoutes);
app.use("/auth", authRoutes);

app.use(notFound);
app.use(errorHandler);



app.listen(3000, () => {
  console.log("Server running on port 3000");
});
