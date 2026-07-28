const express = require("express");
const router = express.Router();
const VolunteerEvent = require("../models/VolunteerEvent");

// GET /api/events  -> the entire database (with optional search via query params)
router.get("/", async (req, res) => {
  try {
    const { organization, category } = req.query;
    const filter = {};

    // Optional GET: search for a specific entry by organization or category
    if (organization) {
      filter.organization = { $regex: organization, $options: "i" };
    }
    if (category) {
      filter.category = category;
    }

    const events = await VolunteerEvent.find(filter).sort({ date: -1 });
    res.status(200).json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/events/:id -> a single entry
router.get("/:id", async (req, res) => {
  try {
    const event = await VolunteerEvent.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ error: "Event not found" });
    }
    res.status(200).json(event);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/events -> enter a specific new entry
router.post("/", async (req, res) => {
  try {
    const newEvent = new VolunteerEvent(req.body);
    const savedEvent = await newEvent.save();
    res.status(201).json(savedEvent);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT /api/events/:id -> update an entry
router.put("/:id", async (req, res) => {
  try {
    const updatedEvent = await VolunteerEvent.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedEvent) {
      return res.status(404).json({ error: "Event not found" });
    }
    res.status(200).json(updatedEvent);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE /api/events/:id -> remove an entry
router.delete("/:id", async (req, res) => {
  try {
    const deletedEvent = await VolunteerEvent.findByIdAndDelete(req.params.id);
    if (!deletedEvent) {
      return res.status(404).json({ error: "Event not found" });
    }
    res.status(200).json({ message: "Event deleted", deletedEvent });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
