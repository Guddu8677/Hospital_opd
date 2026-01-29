const { calculatePriority } = require("./priorityEngine");
const { checkCapacity } = require("./slotEngine");

function allocateToken(slot, patient) {
  const priority = calculatePriority(patient.type);

  const token = {
    tokenId: Date.now() + Math.random(),
    patientId: patient.id,
    type: patient.type,
    priority,
    status: "ACTIVE",
    createdAt: new Date()
  };

  const decision = checkCapacity(slot, patient.type === "emergency");

  if (decision === "HARD") {
    slot.active.push(token);
    token.allocation = "HARD";
  } else if (decision === "SOFT") {
    slot.elastic.push(token);
    token.allocation = "ELASTIC";
  } else {
    slot.waitlist.push(token);
    token.allocation = "WAITLIST";
  }

  return token;
}

module.exports = { allocateToken };
