function reallocateSlot(slot) {
  slot.waitlist.sort((a, b) => b.priority - a.priority);

  while (slot.active.length < slot.hard && slot.waitlist.length > 0) {
    const promoted = slot.waitlist.shift();
    slot.active.push(promoted);
    promoted.allocation = "HARD";
  }
}

module.exports = { reallocateSlot };
