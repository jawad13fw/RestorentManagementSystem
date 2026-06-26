const express = require("express");
const router = express.Router();
const { Table } = require('../Models/models');

// Create a new table
router.post("/", async (req, res) => {
  try {
    const table = new Table(req.body);
    const savedTable = await table.save();
    res.status(201).json({ message: "Table created successfully", data: savedTable });
  } catch (error) {
    res.status(400).json({ message: "Error creating table", error: error.message });
  }
});

// Get all tables
router.get("/", async (req, res) => {
  try {
    const tables = await Table.find();
    res.status(200).json(tables);
  } catch (error) {
    res.status(500).json({ message: "Error fetching tables", error: error.message });
  }
});

// Get a single table by ID
router.get("/:id", async (req, res) => {
  try {
    const table = await Table.findById(req.params.id);
    if (!table) return res.status(404).json({ message: "Table not found" });
    res.status(200).json(table);
  } catch (error) {
    res.status(500).json({ message: "Error fetching table", error: error.message });
  }
});

// Update a table by ID
router.put("/:id", async (req, res) => {
  try {
    const updatedTable = await Table.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updatedTable) return res.status(404).json({ message: "Table not found" });
    res.status(200).json({ message: "Table updated successfully", data: updatedTable });
  } catch (error) {
    res.status(400).json({ message: "Error updating table", error: error.message });
  }
});

// Delete a table by ID
router.delete("/:id", async (req, res) => {
  try {
    const deletedTable = await Table.findByIdAndDelete(req.params.id);
    if (!deletedTable) return res.status(404).json({ message: "Table not found" });
    res.status(200).json({ message: "Table deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting table", error: error.message });
  }
});

// Mark a table as available/unavailable
router.patch("/:id/availability", async (req, res) => {
  try {
    const { isAvailable } = req.body;
    const updatedTable = await Table.findByIdAndUpdate(
      req.params.id,
      { isAvailable },
      { new: true }
    );
    if (!updatedTable) return res.status(404).json({ message: "Table not found" });
    res.status(200).json({ message: "Table availability updated", data: updatedTable });
  } catch (error) {
    res.status(400).json({ message: "Error updating availability", error: error.message });
  }
});

module.exports = router;
