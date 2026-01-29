function calculatePriority(type, waitingMinutes = 0) {
  const base = {
    emergency: 100,
    paid: 70,
    followup: 50,
    online: 30,
    walkin: 20
  };

  const aging = Math.floor(waitingMinutes / 10) * 5;

  return base[type] + aging;
}

module.exports = { calculatePriority };
