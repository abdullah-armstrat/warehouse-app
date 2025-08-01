const Shelf = require("../models/Shelf");
const qrcode = require("qrcode");

// ↩ GET /api/warehouses/:wid/shelves
exports.getShelves = async (req, res, next) => {
  try {
    const shelves = await Shelf.find({ warehouse: req.params.wid });
    res.json(shelves);
  } catch (err) {
    next(err);
  }
};

// ↩ POST /api/warehouses/:wid/shelves
exports.createShelf = async (req, res, next) => {
  try {
    const { label } = req.body;
    const shelf = await Shelf.create({
      warehouse: req.params.wid,
      label,
    });

    // encode a URL or just the ID—here we store direct ID
    const qrData = await qrcode.toDataURL(shelf._id.toString());
    shelf.qrCodeData = qrData;
    await shelf.save();

    res.status(201).json(shelf);
  } catch (err) {
    next(err);
  }
};

// ↩ GET /api/shelves/:sid
exports.getShelf = async (req, res, next) => {
  try {
    const shelf = await Shelf.findById(req.params.sid);
    if (!shelf) return res.status(404).json({ message: "Shelf not found" });
    res.json(shelf);
  } catch (err) {
    next(err);
  }
};

// ↩ PUT /api/shelves/:sid
exports.updateShelf = async (req, res, next) => {
  try {
    const shelf = await Shelf.findByIdAndUpdate(req.params.sid, req.body, {
      new: true,
    });
    res.json(shelf);
  } catch (err) {
    next(err);
  }
};

// ↩ DELETE /api/shelves/:sid
exports.deleteShelf = async (req, res, next) => {
  try {
    await Shelf.findByIdAndDelete(req.params.sid);
    res.json({ message: "Shelf removed" });
  } catch (err) {
    next(err);
  }
};

// GET /api/shelves/find?label=A-01
exports.findByLabel = async (req, res, next) => {
    try {
      const shelf = await Shelf.findOne({ label: req.query.label });
      if (!shelf) return res.status(404).json({ message: "Shelf not found" });
      res.json(shelf);
    } catch (err) {
      next(err);
    }
  };
  