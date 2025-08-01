const Warehouse = require("../models/Warehouse");

// @desc    Get all warehouses
// @route   GET /api/warehouses
exports.getWarehouses = async (req, res, next) => {
  try {
    const data = await Warehouse.find({});
    res.json(data);
  } catch (err) {
    next(err);
  }
};

// @desc    Create new warehouse
// @route   POST /api/warehouses
exports.createWarehouse = async (req, res, next) => {
  try {
    const warehouse = await Warehouse.create(req.body);
    res.status(201).json(warehouse);
  } catch (err) {
    next(err);
  }
};
