const express = require("express");
const router = express.Router();
const {Order,MenuItem} = require('../Models/models')



// Create Order
router.post("/", async (req, res) => {
  try {
    const { customer, table, items } = req.body;

    if (!customer || !items || items.length === 0) {
      return res.status(400).json({ message: "Customer and items are required" });
    }

    // Calculate totalAmount
    let totalAmount = 0;
    for (const i of items) {
      const menuItem = await MenuItem.findById(i.menuItem);
      if (!menuItem) {
        return res.status(404).json({ message: `MenuItem ${i.menuItem} not found` });
      }
      totalAmount += menuItem.price * i.quantity;
    }

    const newOrder = await Order.create({ customer, table, items, totalAmount });

    res.status(201).json({ message: "Order created", data: newOrder });
  } catch (error) {
    res.status(500).json({ message: "Error creating order", error: error.message });
  }
});

// Get all Orders
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("customer")
      .populate("table")
      .populate("items.menuItem");
    res.status(200).json({ data: orders });
  } catch (error) {
    res.status(500).json({ message: "Error fetching orders", error: error.message });
  }
});

// Get single Order by ID
router.get("/:id", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("customer")
      .populate("table")
      .populate("items.menuItem");

    if (!order) return res.status(404).json({ message: "Order not found" });

    res.status(200).json({ data: order });
  } catch (error) {
    res.status(500).json({ message: "Error fetching order", error: error.message });
  }
});

// Update Order status
router.put("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    if (!["pending", "completed", "cancelled"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!order) return res.status(404).json({ message: "Order not found" });

    res.status(200).json({ message: "Order updated", data: order });
  } catch (error) {
    res.status(500).json({ message: "Error updating order", error: error.message });
  }
});

// Delete Order
router.delete("/:id", async (req, res) => {
  try {
    const deletedOrder = await Order.findByIdAndDelete(req.params.id);
    if (!deletedOrder) return res.status(404).json({ message: "Order not found" });

    res.status(200).json({ message: "Order deleted", data: deletedOrder });
  } catch (error) {
    res.status(500).json({ message: "Error deleting order", error: error.message });
  }
});

module.exports = router;
