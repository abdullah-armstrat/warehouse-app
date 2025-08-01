const bcrypt = require("bcryptjs");
const User   = require("../models/User");

/* -----------------------------------------------------------
   GET /api/users            ?role=picker
------------------------------------------------------------ */
exports.getUsers = async (req, res) => {
  try {
    const filter = req.query.role ? { role: req.query.role } : {};
    const users  = await User.find(filter).select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* -----------------------------------------------------------
   POST /api/users
------------------------------------------------------------ */
exports.createUser = async (req, res) => {
  try {
    const { name, email, password, role = "picker", permissions = [] } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ message: "Missing fields" });

    if (await User.findOne({ email }))
      return res.status(409).json({ message: "Email already used" });

    const hash = await bcrypt.hash(password, 12);

    const userDoc = await User.create({
      name,
      email,
      password: hash,
      role,
      permissions,
    });

    const user = userDoc.toObject();
    delete user.password;

    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* -----------------------------------------------------------
   PUT /api/users/:id
------------------------------------------------------------ */
exports.updateUser = async (req, res) => {
  try {
    const data = { ...req.body };
    if (data.password)
      data.password = await bcrypt.hash(data.password, 12);

    const user = await User.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true,
      lean: true,
    });

    if (!user) return res.status(404).json({ message: "User not found" });

    delete user.password;
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* -----------------------------------------------------------
   DELETE /api/users/:id
------------------------------------------------------------ */
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(204).end();
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
