
// Welcome the player and get their name
let playerName = prompt('To continue, please enter your name: ');

// Display welcome message
alert(`Let's Play Bear, Ninja, Hunter ${playerName}!`);

// Get player's choice
let playerChoice = prompt('Please enter your choice: Bear, Ninja, or Hunter');

// Computer's choice is hardcoded to "Bear" for this version
let computerChoice = "Bear";

// Create the game result message
let gameResult = `${playerName} chose ${playerChoice}
Computer chose ${computerChoice}`;

// Display results in both console and on the page
console.log(gameResult);
document.getElementById('result').innerHTML = gameResult;
