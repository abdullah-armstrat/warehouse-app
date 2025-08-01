// server/seedAdmin.js
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt   = require("bcryptjs");
const User     = require("./models/User");

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const pwHash = await bcrypt.hash("AdminPass123", 12);

    // upsert: if admin already exists, just update password / role
    const admin = await User.findOneAndUpdate(
      { email: "admin@demo.com" },
      { name: "Admin", email: "admin@demo.com", password: pwHash, role: "admin" },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    console.log("✅ Admin ready:", admin.email);
  } catch (err) {
    console.error(err);
  } finally {
    mongoose.connection.close();
  }
})();
