function checkCapacity(slot, isEmergency) {
  if (slot.active.length < slot.hard) {
    return "HARD";
  }

  if (isEmergency && slot.elastic.length < slot.soft) {
    return "SOFT";
  }

  return "WAIT";
}

module.exports = { checkCapacity };
