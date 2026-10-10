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
let humanScore = 0;
let computerScore = 0;
let totalScore = 0;

function playGame() {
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
    const finalscore = document.getElementById("final-score");
    if (humanScore === 5 || computerScore === 5) {
      if (humanScore === 5) {
        finalscore.textContent = "Congrats,you win the game!!";
      } else if (humanScore === computerScore) {
        finalscore.textContent = "It's a draw game!";
      } else {
        finalscore.textContent = "Computer wins the game!";
      }
    } else {
      finalscore.textContent = "play one more round to finish the game!";
    }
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
  const btn2 = document.getElementById("btn2");
  btn2.addEventListener("click", () => {
    computerResult = getComputerChoice();
    playRound(computerResult, btn2.value);
    const humanOption = document.getElementById("human-option");
    humanOption.textContent = `your choice: ${btn2.value.toLowerCase()}`;

    const computerOption = document.getElementById("computer-option");
    computerOption.textContent = `Computer's choice: ${computerResult}`;
  });
  const btn3 = document.getElementById("btn3");
  btn3.addEventListener("click", () => {
    computerResult = getComputerChoice();
    playRound(computerResult, btn3.value);
    const humanOption = document.getElementById("human-option");
    humanOption.textContent = `your choice: ${btn3.value.toLowerCase()}`;

    const computerOption = document.getElementById("computer-option");
    computerOption.textContent = `Computer's choice: ${computerResult}`;
  });
}

//playRound(computerResult, humanResult);

playGame();
