function getComputerChoice() {
  let str1 = "rock";
  let str2 = "paper";
  let str3 = "scissors";
  let num = Math.random();

  if (num < 1 / 3) return str1;
  else if (num < 2 / 3) return str2;
  else return str3;
}
let computerResult = getComputerChoice();

console.log(`Computer's choice: ${computerResult}`);
function getHumanChoice() {
  let humanChoice = prompt(
    "Please enter your choice from rock, paper, or scissors"
  );
  return humanChoice.toLowerCase();
}
let humanResult = getHumanChoice();

console.log(`your choice: ${humanResult}`);

let humanScore = 0;
let computerScore = 0;

function playRound(computerChoice, humanChoice) {
  /*computerChoice = computerChoice.toLowerCase();
  humanChoice = humanChoice.toLowerCase();*/

  if (computerChoice === "rock" && humanChoice === "paper") {
    humanScore += humanScore;

    console.log("You win");
  } else if (computerChoice === "rock" && humanChoice === "scissors") {
    computerScore += computerScore;

    console.log("Computer wins");
  } else if (computerChoice === "rock" && humanChoice === "rock") {
    console.log("It's a draw!");
  } else if (computerChoice === "scissors" && humanChoice === "paper") {
    computerScore += computerScore;
    console.log("Computer wins");
  } else if (computerChoice === "scissors" && humanChoice === "rock") {
    humanScore += humanScore;
    console.log("You win");
  } else if (computerChoice === "scissors" && humanChoice === "scissors") {
    console.log("It's a draw!");
  } else if (computerChoice === "paper" && humanChoice === "rock") {
    computerScore += computerScore;

    console.log("Computer wins");
  } else if (computerChoice === "paper" && humanChoice === "paper") {
    console.log("It's a draw!");
  } else if (computerChoice === "paper" && humanChoice === "scissors") {
    humanScore += humanScore;
    console.log("You win");
  }
}
function playGame() {
  let count = 0;
  for (i = 1; i <= 5; i++) {
    playRound(computerResult, humanResult);
    count++;
  }
}
