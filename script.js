let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
const userScoreContainer = document.querySelector("#user-score-container");
const compScoreContainer = document.querySelector("#comp-score-container");

const genCompChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

const drawGame = () => {
  msg.innerText = "It's a Draw! Play Again 😐";
  msg.style.background =
    "linear-gradient(145deg, rgba(107, 114, 128, 0.95), rgba(75, 85, 99, 0.95))";
  msg.style.boxShadow =
    "0 10px 40px rgba(0, 0, 0, 0.3), 0 0 30px rgba(107, 114, 128, 0.5)";
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScorePara.innerText = userScore;
    userScoreContainer.classList.add("pulse");
    setTimeout(() => userScoreContainer.classList.remove("pulse"), 500);

    msg.innerText = `You Win! 🎉 Your ${userChoice} beats ${compChoice}`;
    msg.style.background =
      "linear-gradient(145deg, rgba(34, 197, 94, 0.95), rgba(22, 163, 74, 0.95))";
    msg.style.boxShadow =
      "0 10px 40px rgba(0, 0, 0, 0.3), 0 0 40px rgba(34, 197, 94, 0.6)";
  } else {
    compScore++;
    compScorePara.innerText = compScore;
    compScoreContainer.classList.add("pulse");
    setTimeout(() => compScoreContainer.classList.remove("pulse"), 500);

    msg.innerText = `You Lose 😢 ${compChoice} beats your ${userChoice}`;
    msg.style.background =
      "linear-gradient(145deg, rgba(239, 68, 68, 0.95), rgba(220, 38, 38, 0.95))";
    msg.style.boxShadow =
      "0 10px 40px rgba(0, 0, 0, 0.3), 0 0 40px rgba(239, 68, 68, 0.6)";
  }
};

const playGame = (userChoice) => {
  const compChoice = genCompChoice();

  if (userChoice === compChoice) {
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = compChoice === "scissors" ? false : true;
    } else {
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});
