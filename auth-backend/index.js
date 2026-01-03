const authMiddleware = require("./middleware/authMiddleware");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const bcrypt = require("bcrypt");
const express = require("express");
const mongoose = require("mongoose");
const User = require("./models/User");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3001"],
    credentials: true,
  })
);

mongoose
  .connect("mongodb://localhost:27017/authDB")
  .then(() => console.log("MongoDB connected ✅"))
  .catch((err) => console.log(err));

app.get("/", (req, res) => {
  res.send("Auth Server Running 🚀");
});

app.get("/profile", authMiddleware, (req, res) => {
  res.send(`Welcome user ${req.userId} 👋`);
});

app.post("/signup", async (req, res) => {
  const { email, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      email,
      password: hashedPassword,
    });

    await user.save();
    res.send("User registered securely ✅");
  } catch (err) {
    res.status(500).send("Signup failed ❌");
  }
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).send("User not found ❌");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).send("Invalid password ❌");

    const token = jwt.sign({ userId: user._id }, "SECRET_KEY", {
      expiresIn: "1d",
    });

    res.cookie("token", token, {
      httpOnly: true,
    });

    res.send("Login successful & token set ✅");
  } catch (err) {
    res.status(500).send("Login failed ❌");
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
