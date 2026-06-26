const express = require("express");
const router = express.Router();
const {Inventory} = require('../Models/models');

// ➤ Create Inventory Item
router.post("/", async (req, res) => {
  try {
    const { itemName, quantity, unit, lowStockAlert } = req.body;

    if (!itemName || !quantity || !unit) {
      return res.status(400).json({ message: "Item name, quantity, and unit are required" });
    }

    const existing = await Inventory.findOne({ itemName });
    if (existing) {
      return res.status(400).json({ message: "Item already exists in inventory" });
    }

    const newItem = await Inventory.create({ itemName, quantity, unit, lowStockAlert });
    res.status(201).json({ message: "Inventory item added", data: newItem });
  } catch (error) {
    res.status(500).json({ message: "Error adding item", error: error.message });
  }
});

// ➤ Get All Inventory Items
router.get("/", async (req, res) => {
  try {
    const items = await Inventory.find();
    res.status(200).json({ data: items });
  } catch (error) {
    res.status(500).json({ message: "Error fetching inventory", error: error.message });
  }
});

// ➤ Get Single Item by ID
router.get("/:id", async (req, res) => {
  try {
    const item = await Inventory.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.status(200).json({ data: item });
  } catch (error) {
    res.status(500).json({ message: "Error fetching item", error: error.message });
  }
});

// ➤ Update Inventory Item
router.put("/:id", async (req, res) => {
  try {
    const { itemName, quantity, unit, lowStockAlert } = req.body;

    const updated = await Inventory.findByIdAndUpdate(
      req.params.id,
      { itemName, quantity, unit, lowStockAlert },
      { new: true, runValidators: true }
    );

    if (!updated) return res.status(404).json({ message: "Item not found" });
    res.status(200).json({ message: "Item updated", data: updated });
  } catch (error) {
    res.status(500).json({ message: "Error updating item", error: error.message });
  }
});

// ➤ Delete Inventory Item
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Inventory.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Item not found" });
    res.status(200).json({ message: "Item deleted", data: deleted });
  } catch (error) {
    res.status(500).json({ message: "Error deleting item", error: error.message });
  }
});

// ➤ Get Low Stock Items
router.get("/alerts/low-stock", async (req, res) => {
  try {
    const lowStockItems = await Inventory.find({ $expr: { $lte: ["$quantity", "$lowStockAlert"] } });
    res.status(200).json({ data: lowStockItems });
  } catch (error) {
    res.status(500).json({ message: "Error fetching low stock items", error: error.message });
  }
});

module.exports = router;
