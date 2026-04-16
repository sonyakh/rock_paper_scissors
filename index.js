/* 
1. Get a random number from 0 to 2.
2. Assign value rock, paper or scissors to that number for the computer choice.
3. Get a value from human.
4. Initialize human and computer scores.
5. Make conditionals.
6. Add a point to the that battle winner's score or to both in draw case.
7. Make it 5 times.
8. Compare - Who has more points win the game, if they have a draw make one more loop
*/

function getComputerChoice(){
    let randomNumber = Math.floor(Math.random()*3);
    let computerChoice;
    switch(randomNumber){
        case 0:
            computerChoice = "scissors";
            break;
        case 1:
            computerChoice = "paper";
            break;
        case 2:
            computerChoice = "rock"
            break;
    } 
    console.log("computer choice: ", computerChoice);
    return computerChoice;
}

function getHumanChoice(){
    let humanChoice = prompt("Please, write your choice: rock, paper or scissors?");
    console.log("human choice: ", humanChoice)
    return humanChoice.toLowerCase();
}


let humanScore = 0;
let computerScore = 0;
function playRound(humanChoice, computerChoice){
    if (humanChoice == "scissors" && computerChoice == "paper"){
        humanScore++;
    } else if (humanChoice == "paper" && computerChoice == "scissors"){
        computerScore++;
    } else if (humanChoice == "paper" && computerChoice == "rock"){
        humanScore++;
    } else if (humanChoice == "rock" && computerChoice == "paper"){
        computerScore++;
    } else if (humanChoice == "rock" && computerChoice == "scissors"){
        humanScore++;
    } else if (humanChoice == "scissors" && computerChoice == "rock"){
        computerScore++;
    } else {
        humanScore++;
        computerScore++;
    }
    console.log(`humanScore: ${humanScore}\n computerScore: ${computerScore}`);
}

function playGame(rounds){
    for (let i = 1; i < rounds; i++){
        console.log(`Round ${i}`)
        playRound(getHumanChoice(), getComputerChoice());
    }
    let arrayScore = [humanScore, computerScore];
    return arrayScore;
}

function whoIsWinner(arrayScore){
    let humanScore = arrayScore[0];
    let computerScore = arrayScore[1];

    if (humanScore > computerScore){
        console.log(`Winner is HUMAN!!!`);
    } else if (computerScore > humanScore){
        console.log(`Winner is COMPUTER!!!`);
    } else{
        console.log("A DRAW! One more round!")
        whoIsWinner(playGame(2));
    }
}

whoIsWinner(playGame(6));