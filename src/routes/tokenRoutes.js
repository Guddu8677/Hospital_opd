const express = require("express");
const store = require("../data/store");
const { allocateToken } = require("../engine/tokenEngine");
const { reallocateSlot } = require("../engine/reallocator");

const router = express.Router();

/**
 * BOOK TOKEN
 */
router.post("/tokens/book", (req, res) => {
  const { patientId, type, doctorId, slotId } = req.body;

  const slot = store.slots[doctorId]?.[slotId];
  if (!slot) return res.status(404).json({ error: "Slot not found" });

  const token = allocateToken(slot, { id: patientId, type });

  res.json(token);
});

/**
 * EMERGENCY INSERT
 */
router.post("/tokens/emergency", (req, res) => {
  const { patientId, doctorId, slotId } = req.body;

  const slot = store.slots[doctorId]?.[slotId];
  if (!slot) return res.status(404).json({ error: "Slot not found" });

  const token = allocateToken(slot, { id: patientId, type: "emergency" });

  res.json(token);
});

/**
 * CANCEL TOKEN
 */
router.post("/tokens/cancel/:tokenId", (req, res) => {
  const tokenId = req.params.tokenId;

  Object.values(store.slots).forEach(doctorSlots => {
    Object.values(doctorSlots).forEach(slot => {
      slot.active = slot.active.filter(t => t.tokenId != tokenId);
      slot.elastic = slot.elastic.filter(t => t.tokenId != tokenId);
      reallocateSlot(slot);
    });
  });

  res.json({ message: "Token cancelled and reallocation done" });
});

/**
 * VIEW OPD QUEUE
 */
router.get("/opd/queue/:doctorId", (req, res) => {
  const doctorSlots = store.slots[req.params.doctorId];
  if (!doctorSlots) return res.status(404).json({ error: "Doctor not found" });

  res.json(doctorSlots);
});

module.exports = router;
