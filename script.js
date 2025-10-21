let humanScore = 0;
let computerScore = 0;
let currentRoundNumber = 1;

// Write your code below:
function generateTarget() {
  return Math.floor(Math.random() * 10);
}

function getAbsoluteDistance(player, target) {
  return Math.abs(player - target);
}

function compareGuesses(user, comp, target) {
  if (0 > user || user > 9) {
    alert("Number out of range. [Accepted range: 0-9]");
    return;
  }
  let userGuessDiff = getAbsoluteDistance(user, target);
  if (userGuessDiff === 0) return true;

  let compGuessDiff = getAbsoluteDistance(comp, target);
  if (compGuessDiff === 0) return false;

  if (userGuessDiff <= compGuessDiff) {
    return true;
  } else {
    return false;
  }
}

function updateScore(winner) {
  if (winner === "human") humanScore += 1;
  if (winner === "computer") computerScore += 1;
}

function advanceRound() {
  currentRoundNumber += 1;
}
