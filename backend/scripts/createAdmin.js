/**
 * Run ONCE after deploying to create your admin account.
 * Usage: node scripts/createAdmin.js
 */
const mongoose = require("mongoose");
const dotenv   = require("dotenv");
const path     = require("path");

dotenv.config({ path: path.join(__dirname, "..", ".env") });
const User = require("../models/User");

const ADMIN = {
  fullName: "Priyanshu Verma",
  email:    "priyanshuverma8541@gmail.com", // ← change before running
  phone:    "6207855397",
  password: "BuildHubAdmin@2026",            // ← change to strong password
  role:     "admin",
};

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected");

    const existing = await User.findOne({ email: ADMIN.email });
    if (existing) {
      console.log("⚠️ Admin already exists:", existing.email);
      console.log("   Delete from MongoDB Atlas to recreate.");
      process.exit(0);
    }

    const admin = await User.create(ADMIN);
    console.log("\n🎉 Admin created!");
    console.log("─────────────────────────────────");
    console.log("Email:   ", admin.email);
    console.log("Password:", ADMIN.password);
    console.log("─────────────────────────────────");
    console.log("Login at the BuildHub admin panel.");
    process.exit(0);
  } catch (err) {
    console.error("❌", err.message); process.exit(1);
  }
})();
