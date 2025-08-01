// server/controllers/accountController.js
const bcrypt = require("bcryptjs");

/* GET  /api/account */
exports.getMe = (req, res) => {
  res.json({
    id:    req.user._id,
    name:  req.user.name,
    email: req.user.email,
    role:  req.user.role,
    photo: req.user.photo || null,
  });
};

/* PUT  /api/account */
exports.updateMe = async (req, res) => {
  const updates = {};

  if (req.body.name)     updates.name     = req.body.name;
  if (req.body.password) updates.password = await bcrypt.hash(req.body.password, 12);
  if (req.file)          updates.photo    = req.file.filename;   // multer handles this

  const user = await req.user.constructor
    .findByIdAndUpdate(req.user._id, updates, { new: true })
    .select("-password");

  res.json(user);
};
