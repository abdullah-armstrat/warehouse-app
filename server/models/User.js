const mongoose = require("mongoose");
const bcrypt   = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name:        { type: String, required: true },
    email:       { type: String, required: true, unique: true, lowercase: true },
    password:    { type: String, required: true, minlength: 6 },
    role:        {
      type: String,
      enum: ["admin", "picker", "inventorySupervisor"],
      default: "picker",
    },
    permissions: { type: [String], default: [] },
    photo:       { type: String },
  },
  { timestamps: true }
);

/* helper for authController (optional) */
userSchema.methods.matchPassword = function (plain) {
  return bcrypt.compare(plain, this.password);
};

module.exports = mongoose.model("User", userSchema);
