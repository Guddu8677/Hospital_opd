const store = require("../data/store");
const { allocateToken } = require("../engine/tokenEngine");
const { reallocateSlot } = require("../engine/reallocator");

function simulateOPDDay() {
  console.log("=== OPD DAY SIMULATION START ===");

  const slot = store.slots.D1["09-10"];

  allocateToken(slot, { id: "P1", type: "online" });
  allocateToken(slot, { id: "P2", type: "walkin" });
  allocateToken(slot, { id: "P3", type: "paid" });
  allocateToken(slot, { id: "E1", type: "emergency" }); 
  allocateToken(slot, { id: "P4", type: "online" });    

  console.log("Before cancellation:", JSON.stringify(slot, null, 2));

  slot.active.pop();
  reallocateSlot(slot);

  console.log("After cancellation:", JSON.stringify(slot, null, 2));

  console.log("=== OPD DAY SIMULATION END ===");
}

module.exports = { simulateOPDDay };
