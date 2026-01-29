const store = {
  doctors: {
    D1: { id: "D1", name: "Dr. A" },
    D2: { id: "D2", name: "Dr. B" },
    D3: { id: "D3", name: "Dr. C" }
  },

  slots: {
    D1: {
      "09-10": createSlot(),
      "10-11": createSlot()
    },
    D2: {
      "09-10": createSlot(),
      "10-11": createSlot()
    },
    D3: {
      "09-10": createSlot()
    }
  }
};

function createSlot() {
  return {
    hard: 3,          // HARD capacity
    soft: 1,          // Elastic buffer (emergency)
    active: [],
    elastic: [],
    waitlist: []
  };
}

module.exports = store;
