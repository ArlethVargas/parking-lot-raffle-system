// backend/src/utils/randomizer.js
/**
 * Utility for random operations in the raffle system.
 */
const shuffleArray = (inputArray) => {
  const array = [...inputArray];
  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

module.exports = { shuffleArray };
