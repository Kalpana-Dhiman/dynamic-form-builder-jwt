import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.js";
import formRoutes from "./routes/forms.js";

dotenv.config();

const app = express();
const PORT = 5001; // ✅ DEFINE PORT ONCE

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/forms", formRoutes);

// 🔒 Prevent double server start
if (!global._serverStarted) {
  global._serverStarted = true;

  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
      console.log("MongoDB Connected");
      app.listen(PORT, () =>
        console.log(`Server running on port ${PORT}`)
      );
    })
    .catch((err) => console.error(err));
}



// Signup
app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password)
    return res.json({ error: "All fields required" });

  const exist = await User.findOne({ email });
  if (exist) return res.json({ error: "Email already exists" });

  const hashed = await bcrypt.hash(password, 10);

  await User.create({ name, email, password: hashed });

  res.json({ success: true, message: "User created" });
});

// Login
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.json({ error: "Invalid Email" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.json({ error: "Wrong Password" });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "7d"
  });

  res.json({ success: true, token });
});



