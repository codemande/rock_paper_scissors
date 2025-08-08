var rock = document.querySelector('.rock');
var paper = document.querySelector('.paper');
var scissors = document.querySelector('.scissors');
var gameDeclaration = document.querySelector('.game-declaration');
var playerChoice = document.querySelector('.playerChoice');
var computerChoice = document.querySelector('.computerChoice');
var resetBtn = document.querySelector('.reset-btn');
var scoreWin = document.querySelector('.scoreBoard-win');
var scoreLose = document.querySelector('.scoreBoard-loss');
var scoreTie = document.querySelector('.scoreBoard-tie');

var score = JSON.parse(localStorage.getItem('score')) || {
  win: 0,
  lose: 0,
  tie: 0,
}

// Checking for computer move
var computerMove = "";
function computerPlay() {
  var randomMove = Math.floor(Math.random() * 10);
  if(randomMove <= 3){
    computerMove = "rock";
    computerChoice.textContent ="✊";
  }else if (randomMove > 3 && randomMove <= 6){
    computerMove = "paper";
    computerChoice.textContent ="🤚";
  } else{
    computerMove = "scissors";
    computerChoice.textContent ="✌️";
  }
}


// Checking for player move
var playerMove = "";
function playerPlay() {
  rock.addEventListener("click", () => {
    playerMove = "rock";
    playRound();
    declareScore(); 
    playerChoice.textContent = "✊";
  });
  paper.addEventListener("click", () => {
    playerMove = "paper";
    playRound();
    declareScore();
    playerChoice.textContent = "🤚"; 
  });
  scissors.addEventListener("click", () => {
    playerMove = "scissors";
    playRound();
    declareScore(); 
    playerChoice.textContent = "✌️";
  });
}

// Game logic
var result = "";
function playRound() {
  computerPlay(); 

  if (playerMove === computerMove) {
    result = "Tie"
  } else if (
    (playerMove === "rock" && computerMove === "scissors") ||
    (playerMove === "paper" && computerMove === "rock") ||
    (playerMove === "scissors" && computerMove === "paper")
  ) {
    result = "Win"
  } else {
    result = "Lose"
  }

  //Updating Score
  if(result === 'Win'){
    score.win++;
  }
  else if (result === 'Lose'){
    score.lose++;
  }
  else if ( result === 'Tie'){
    score.tie++;
  }
  localStorage.setItem('score', JSON.stringify(score));
}

// Game Declaration
function declareScore(){
  if(result === "Win"){
    gameDeclaration.classList.remove("lose-class", "tie-class");
    gameDeclaration.classList.add("win-class");
    gameDeclaration.textContent = "YOU WIN";
  } else if(result === "Tie"){
    gameDeclaration.classList.remove("lose-class", "win-class");
    gameDeclaration.classList.add("tie-class");
    gameDeclaration.textContent = "YOU WIN";
    gameDeclaration.textContent = "YOU TIE";
  }else if(result === "Lose"){
    gameDeclaration.classList.remove("win-class", "tie-class");
    gameDeclaration.classList.add("lose-class");
    gameDeclaration.textContent = "YOU WIN";
    gameDeclaration.textContent = "YOU LOSE";
  } else {
    gameDeclaration.textContent = "";
  }

  scoreUpdate();
}

//Score Board Update
function scoreUpdate (){
  scoreWin.textContent = score.win;
  scoreLose.textContent = score.lose;
  scoreTie.textContent = score.tie;
}

// Reset Button
resetBtn.addEventListener("click", () =>{
  score.win = 0;
  score.tie = 0;
  score.lose = 0;

  localStorage.setItem('score', JSON.stringify(score));

  scoreUpdate()

  gameDeclaration.classList.remove("lose-class", "win-class");
  gameDeclaration.classList.add("tie-class");

  gameDeclaration.textContent = "MAKE YOUR CHOICE";
  playerChoice.textContent = "";
  computerChoice.textContent = "";
})

playerPlay();