import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import User from "./models/User.js";
import bcrypt from "bcryptjs";

dotenv.config();
const app = express();

// ✅ Middleware
app.use(cors({ origin: "http://localhost:3000" })); // allow React frontend
app.use(express.json());

// ✅ Routes
app.use("/api/auth", authRoutes);

// ✅ Connect Database
connectDB();

// ✅ Seed Admin User
const seedAdmin = async () => {
  try {
    const adminExists = await User.findOne({ email: "nive12@gmail.com" });
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash("nivethanive@2006", 10);
      await User.create({
        name: "nivetha",
        email: "nive12@gmail.com",
        password: hashedPassword,
        role: "admin",
      });
      console.log("✅ Admin user created: nive12@gmail.com / nivethanive@2006");
    } else {
      console.log("ℹ️ Admin user already exists");
    }
  } catch (err) {
    console.error("❌ Error seeding admin:", err.message);
  }
};
seedAdmin();

// ✅ Test Route
app.get("/", (req, res) => {
  res.send("Backend + MongoDB is running ✅");
});

// ✅ Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
