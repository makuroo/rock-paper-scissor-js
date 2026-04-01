const choices = ["rock", "paper", "scissor"];

let playerScores = 0;
let computerScores = 0;

function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function getUserChoice() {
  const userInput = prompt("Enter rock, paper, or scissor:");
  const userChoice = userInput.toLowerCase();
  if (choices.includes(userChoice)) {
    return userChoice;
  } else {
    alert("Invalid choice. Please enter rock, paper, or scissor.");
    return getUserChoice();
  }
}

function getRoundResult(userChoice, computerChoice) {
  alert(`Player choice: ${userChoice} Computer choice ${computerChoice}`);
  if (
    (userChoice == "paper" && computerChoice == "rock") ||
    (userChoice == "rock" && computerChoice == "scissor") ||
    (userChoice == "scissor" && computerChoice == "paper")
  ) {
    playerScores++;
  }

    if (
    (computerChoice == "paper" && userChoice == "rock") ||
    (computerChoice == "rock" && userChoice == "scissor") ||
    (computerChoice == "scissor" && userChoice == "paper")
  ) {
    computerScores++;
  }
}

function playRound() {
  const playerChoice = getUserChoice();
  const computerChoice = getComputerChoice();
  getRoundResult(playerChoice,computerChoice);
  alert(`Player scores: ${playerScores} Computer scores: ${computerScores}`)
}

function playGame() {
  playerScores = 0;
  computerScores = 0;

  alert("start game");
  for (let i = 0; i < 5; i++) {
    playRound();
  }

  if (playerScores > computerScores) {
    alert(`Player win! ${playerScores} - ${computerScores}`);
  } else {
    alert(`Computer win! ${computerScores} - ${playerScores}`);
  }

}

playGame();
