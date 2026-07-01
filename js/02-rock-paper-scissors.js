var userChoice = prompt("Enter rock, paper, or scissors:");

var randomNumber = Math.floor(Math.random() * 3);
var computerChoice;

if (randomNumber === 0) {
    computerChoice = "rock";
} else if (randomNumber === 1) {
    computerChoice = "paper";
} else {
    computerChoice = "scissors";
}

if (userChoice === computerChoice) {
    alert("It's a tie! You both chose " + userChoice);
} 
else if (userChoice === "rock" && computerChoice === "scissors") {
    alert("You win! Rock beats scissors.");
} 
else if (userChoice === "paper" && computerChoice === "rock") {
    alert("You win! Paper beats rock.");
} 
else if (userChoice === "scissors" && computerChoice === "paper") {
    alert("You win! Scissors beats paper.");
} 
else {
    alert("You lose! " + computerChoice + " beats " + userChoice);
}