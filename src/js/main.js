import Game from "./game.js";

const game = new Game();

const initApp = () => {
    initAllTimeData(); // Initialize all time data
    updateAllTimeScoreBoard(); // Update scoreboard
    listenForPlayerChoice(); // Listen for player choice
    listenForEnterKey(); // Listen for enter key
    listenForPlayAgain(); // Listen for play again
    lockCompGameBoardHeight();
}

document.addEventListener("DOMContentLoaded", initApp);

const initAllTimeData = () => {
    game.setPlayerAllTimeScore(parseInt(localStorage.getItem("playerAllTimeScore")) || 0);
    game.setCompAllTimeScore(parseInt(localStorage.getItem("compAllTimeScore")) || 0);
}

const updateAllTimeScoreBoard = () => {
    const playerAllTimeScore = document.getElementById("player-all-time-score");
    playerAllTimeScore.textContent = game.getPlayerAllTimeScore();
    playerAllTimeScore.ariaLabel = `Player has ${game.getPlayerAllTimeScore()} all time wins`

    const compAllTimeScore = document.getElementById("computer-all-time-score");
    compAllTimeScore.textContent = game.getCompAllTimeScore();
    compAllTimeScore.ariaLabel = `Computer has ${game.getCompAllTimeScore()} all time wins`
}

const updateSessionScoreBoard = () => {
    const playerSessionScore = document.getElementById("player-session-score");
    playerSessionScore.textContent = game.getPlayerSessionScore();
    playerSessionScore.ariaLabel = `Player has ${game.getPlayerSessionScore()} wins this session `

    const compSessionScore = document.getElementById("computer-session-score");
    compSessionScore.textContent = game.getCompSessionScore();
    compSessionScore.ariaLabel = `Computer has ${game.getCompSessionScore()} wins this session `
}

const listenForEnterKey = () => {
    window.addEventListener("keydown", (event) => {
        if (event.code === "Enter" && event.target.tagName === "IMG") {
            event.target.click();
        } 
    })
}

const listenForPlayAgain = () => {
    const playAgainForm = document.querySelector("form");
    playAgainForm.addEventListener("submit", (event) => {
        event.preventDefault();
        resetBoard();
    })
}

const resetBoard = () => {
    
}


const listenForPlayerChoice = () => {
    const playerChoices = document.querySelectorAll(".player-choices .gameboard .gameboard-cell img");
    playerChoices.forEach(choice => {
        choice.addEventListener("click", (event) => {
            if (game.getActiveStatus()) return;
            game.startGame();
            const playerChoice = event.target.parentElement.id;
            updatePlayerMessage(playerChoice);
            playerChoices.forEach(choice => {
                if (choice == event.target) {
                    choice.parentElement.classList.add("selected");
                } else {
                    choice.parentElement.classList.add("not-selected");
                }
            })

        })
    })
}

const updatePlayerMessage = (playerChoice) => {
    const playerMessage = document.getElementById("p1msg").textContent;
    playerMessage += `${playerChoice[0].toUpperCase() + playerChoice.slice(1)}`;
    document.getElementById("p1msg").textContent = playerMessage;
}

const lockCompGameBoardHeight = () => {
    const compGameBoard = document.querySelector(".computer-choices .gameboard");
    const compGBStyles = getComputedStyle(compGameBoard);
    const height = compGBStyles.getPropertyValue("height");
    compGameBoard.style.minHeight = height;
}