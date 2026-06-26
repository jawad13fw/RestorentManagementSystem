const express = require("express");
const router = express.Router();
const {Reservation, Table} = require('../Models/models');


// Create Reservation
router.post("/", async (req, res) => {
  try {
    const { customer, table, reservationTime } = req.body;

    if (!customer || !table || !reservationTime) {
      return res.status(400).json({ message: "Customer, table and time are required" });
    }

    // Check if table is already reserved at that time
    const existing = await Reservation.findOne({
      table,
      reservationTime: new Date(reservationTime),
      status: "reserved"
    });

    if (existing) {
      return res.status(400).json({ message: "Table already reserved at this time" });
    }

    const newReservation = await Reservation.create({
      customer,
      table,
      reservationTime
    });

    res.status(201).json({ message: "Reservation created", data: newReservation });
  } catch (error) {
    res.status(500).json({ message: "Error creating reservation", error: error.message });
  }
});

// Get all Reservations
router.get("/", async (req, res) => {
  try {
    const reservations = await Reservation.find()
      .populate("customer")
      .populate("table");
    res.status(200).json({ data: reservations });
  } catch (error) {
    res.status(500).json({ message: "Error fetching reservations", error: error.message });
  }
});

// Get single Reservation
router.get("/:id", async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id)
      .populate("customer")
      .populate("table");

    if (!reservation) return res.status(404).json({ message: "Reservation not found" });

    res.status(200).json({ data: reservation });
  } catch (error) {
    res.status(500).json({ message: "Error fetching reservation", error: error.message });
  }
});

// Update Reservation Status
router.put("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    if (!["reserved", "completed", "cancelled"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const updated = await Reservation.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updated) return res.status(404).json({ message: "Reservation not found" });

    res.status(200).json({ message: "Reservation updated", data: updated });
  } catch (error) {
    res.status(500).json({ message: "Error updating reservation", error: error.message });
  }
});

// Delete Reservation
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Reservation.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Reservation not found" });

    res.status(200).json({ message: "Reservation deleted", data: deleted });
  } catch (error) {
    res.status(500).json({ message: "Error deleting reservation", error: error.message });
  }
});

module.exports = router;
