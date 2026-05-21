function getComputerChoice() {
  let str1 = "rock";
  let str2 = "paper";
  let str3 = "scissors";
  let num = Math.random();

  if (num < 1 / 3) return str1;
  else if (num < 2 / 3) return str2;
  else return str3;
}
let computerResult;

function getHumanChoice() {
  let humanChoice = prompt(
    "Please enter your choice from rock, paper, or scissors"
  );
  return humanChoice.toLowerCase();
}
let humanResult;

function playGame() {
  let humanScore = 0;
  let computerScore = 0;
  let totalScore = 0;

  function playRound(computerChoice, humanChoice) {
    if (computerChoice === "rock" && humanChoice === "paper") {
      humanScore += 1;
      console.log("You win");
    } else if (computerChoice === "rock" && humanChoice === "scissors") {
      computerScore += 1;

      console.log("Computer wins");
    } else if (computerChoice === "rock" && humanChoice === "rock") {
      console.log("It's a draw!");
    } else if (computerChoice === "scissors" && humanChoice === "paper") {
      computerScore += 1;
      console.log("Computer wins");
    } else if (computerChoice === "scissors" && humanChoice === "rock") {
      humanScore += 1;
      console.log("You win!");
    } else if (computerChoice === "scissors" && humanChoice === "scissors") {
      console.log("It's a draw!");
    } else if (computerChoice === "paper" && humanChoice === "rock") {
      computerScore += 1;
      console.log("Computer wins");
    } else if (computerChoice === "paper" && humanChoice === "paper") {
      console.log("It's a draw!");
    } else if (computerChoice === "paper" && humanChoice === "scissors") {
      humanScore += 1;
      console.log("You win");
    }
    console.log(`Your score:${humanScore}, Computer score: ${computerScore}`);
  }

  for (i = 1; i <= 5; i++) {
    computerResult = getComputerChoice();
    console.log(`Computer's choice: ${computerResult}`);

    humanResult = getHumanChoice();
    console.log(`your choice: ${humanResult}`);

    playRound(computerResult, humanResult);
  }
  if (humanScore > computerScore) {
    console.log("Congrats,you win!!");
  } else if (humanScore === computerScore) {
    console.log("It's a draw game!");
  } else {
    console.log("Computer wins the game!");
  }
}

playGame();
