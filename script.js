const buttons = document.querySelectorAll(".choice");
const resultText = document.getElementById("result");
const scoreText = document.getElementById("score");

let playerScore = 0;
let computerScore = 0;

const choices = ["rock", "paper", "scissors"];

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const playerChoice = button.getAttribute("data-choice");
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    if (playerChoice === computerChoice) {
      resultText.textContent = "It's a Draw!";
    } 
    else if (
      (playerChoice === "rock" && computerChoice === "scissors") ||
      (playerChoice === "paper" && computerChoice === "rock") ||
      (playerChoice === "scissors" && computerChoice === "paper")
    ) {
      playerScore++;
      resultText.textContent = "You Win!";
    } 
    else {
      computerScore++;
      resultText.textContent = "Computer Wins!";
    }

    scoreText.textContent = `Player: ${playerScore} | Computer: ${computerScore}`;
  });
});