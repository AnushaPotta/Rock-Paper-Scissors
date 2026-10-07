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

/*function getHumanChoice() {
  let humanChoice = prompt(
    "Please enter your choice from rock, paper, or scissors"
  );
  return humanChoice.toLowerCase();
}*/
let humanResult;

function playGame() {
  let humanScore = 0;
  let computerScore = 0;
  let totalScore = 0;

  function playRound(computerChoice, humanChoice) {
    const msg = document.getElementById("message");
    const score = document.getElementById("score");
    if (computerChoice === "rock" && humanChoice === "paper") {
      humanScore += 1;
      msg.textContent = "You win";
    } else if (computerChoice === "rock" && humanChoice === "scissors") {
      computerScore += 1;

      msg.textContent = "Computer wins";
    } else if (computerChoice === "rock" && humanChoice === "rock") {
      msg.textContent = "It's a draw!";
    } else if (computerChoice === "scissors" && humanChoice === "paper") {
      computerScore += 1;
      msg.textContent = "Computer wins";
    } else if (computerChoice === "scissors" && humanChoice === "rock") {
      humanScore += 1;
      msg.textContent = "You win!";
    } else if (computerChoice === "scissors" && humanChoice === "scissors") {
      msg.textContent = "It's a draw!";
    } else if (computerChoice === "paper" && humanChoice === "rock") {
      computerScore += 1;
      msg.textContent = "Computer wins";
    } else if (computerChoice === "paper" && humanChoice === "paper") {
      msg.textContent = "It's a draw!";
    } else if (computerChoice === "paper" && humanChoice === "scissors") {
      humanScore += 1;
      msg.textContent = "You win";
    }
    score.textContent = `Your score:${humanScore}, Computer score: ${computerScore}`;
  }
  //humanResult = getHumanChoice();

  const btn1 = document.getElementById("btn1");
  btn1.addEventListener("click", () => {
    computerResult = getComputerChoice();
    playRound(computerResult, btn1.value);
    const humanOption = document.getElementById("human-option");
    humanOption.textContent = `your choice: ${btn1.value.toLowerCase()}`;

    const computerOption = document.getElementById("computer-option");
    computerOption.textContent = `Computer's choice: ${computerResult}`;
  });

  //playRound(computerResult, humanResult);

  /*if (humanScore > computerScore) {
    console.log("Congrats,you win!!");
  } else if (humanScore === computerScore) {
    console.log("It's a draw game!");
  } else {
    console.log("Computer wins the game!");
  }*/
}

playGame();
