console.log("Hello, World!");

function getComputerChoice () {

    let computerChoice = Math.random();

    if (computerChoice < 0.33) {
        return "rock";
    }
    else if (computerChoice >= .33 && computerChoice < 0.66)
    {
        return "paper";
    }
    else {
        return "scissors";
    }
    }
    console.log(getComputerChoice());

function getHumanChoice () {
    return prompt("Enter rock, paper, or scissors");

}
console.log(getHumanChoice());

let humanScore = 0;
let computerScore = 0;

function playRound (humanChoice, computerChoice) {

    let inputText = humanChoice.toLowerCase();

    if (inputText === "rock" && computerChoice === "scissors") {
        console.log("You win");
        humanScore++;
    } else if (inputText === "paper" && computerChoice === "rock") {
        console.log("You win");
        humanScore++;
    } else if (inputText === "scissors" && computerChoice === "paper") {
        console.log("You win");
        humanScore++;
    } else {
        console.log("You lose");
        computerScore++;
    }
    console.log("Human " + humanScore - computerScore);
}

    function playGame () {

        if ( humanScore < 3 && computerScore < 3) {
            let human = getHumanChoice();
            let computer = getComputerChoice();
            playRound(human, computer);

        if (humanScore === 3) {
            console.log("PLAYER 1 WINS!");
        }
            else if (computerScore === 3) {
            console.log("COMPUTER 2 WINS!");
            }
        }

        }

    playGame();


    console.log("Human Score: " + humanScore);
    console.log("Computer Score: " + computerScore);

