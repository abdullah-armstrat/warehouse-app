const ShelfProduct = require("../models/ShelfProduct");

exports.getInventory = async (req, res, next) => {
  try {
    const rows = await ShelfProduct.find({})
      .populate({
        path: "shelf",
        select: "label",
      })
      .populate({
        path: "product",
        select: "sku name",
      })
      .lean();

    /* normalize into plain array
       { shelfLabel, sku, name, quantity } */
    const out = rows.map((r) => ({
      shelfLabel: r.shelf?.label || "N/A",
      sku: r.product?.sku || "N/A",
      name: r.product?.name || "Unknown",
      quantity: r.quantity,
    }));

    res.json(out);
  } catch (err) {
    next(err);
  }
};
