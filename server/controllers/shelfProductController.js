const ShelfProduct = require("../models/ShelfProduct");
const Product = require("../models/Product");

// GET /api/shelves/:sid/products
exports.getShelfStock = async (req, res, next) => {
  try {
    const stock = await ShelfProduct.find({ shelf: req.params.sid }).populate("product");
    res.json(stock);
  } catch (err) {
    next(err);
  }
};

// POST /api/shelves/:sid/products   { sku, quantity }
exports.addToShelf = async (req, res, next) => {
  try {
    const { sku, quantity } = req.body;

    // find product by SKU
    const product = await Product.findOne({ sku });
    if (!product) return res.status(404).json({ message: "SKU not found" });

    // upsert (increase qty if already on shelf)
    const existing = await ShelfProduct.findOne({
      shelf: req.params.sid,
      product: product._id,
    });

    if (existing) {
      existing.quantity += Number(quantity);
      await existing.save();
      return res.json(existing);
    }

    const created = await ShelfProduct.create({
      shelf: req.params.sid,
      product: product._id,
      quantity,
    });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
};

// PATCH /api/shelf-products/:spid   { delta }  OR  { quantity }
exports.updateQuantity = async (req, res, next) => {
    try {
      const sp = await ShelfProduct.findById(req.params.spid);
      if (!sp) return res.status(404).json({ message: "Not found" });
  
      if (req.body.delta !== undefined) {
        sp.quantity += Number(req.body.delta);
      } else if (req.body.quantity !== undefined) {
        sp.quantity = Number(req.body.quantity);
      }
      if (sp.quantity < 0) sp.quantity = 0; // no negatives
      await sp.save();
      res.json(sp);
    } catch (err) {
      next(err);
    }
  };
  