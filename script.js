// DOM Elements
const playerScoreEl = document.getElementById('playerScore');
const computerScoreEl = document.getElementById('computerScore');
const playerChoiceEl = document.getElementById('playerChoice');
const computerChoiceEl = document.getElementById('computerChoice');
const resultMessageEl = document.getElementById('resultMessage');
const rockBtn = document.getElementById('rockBtn');
const paperBtn = document.getElementById('paperBtn');
const scissorsBtn = document.getElementById('scissorsBtn');
const resetBtn = document.getElementById('resetBtn');

// Game state
let playerScore = 0;
let computerScore = 0;

// Choice emojis mapping
const choiceEmojis = {
    rock: '🪨',
    paper: '📄',
    scissors: '✂️'
};

// Initialize game
function init() {
    // Add event listeners to choice buttons
    rockBtn.addEventListener('click', () => playGame('rock'));
    paperBtn.addEventListener('click', () => playGame('paper'));
    scissorsBtn.addEventListener('click', () => playGame('scissors'));
    resetBtn.addEventListener('click', resetGame);

    // Reset initial display
    resetDisplay();
}

// Reset display to initial state
function resetDisplay() {
    playerChoiceEl.innerHTML = '<span class="emoji">?</span>';
    computerChoiceEl.innerHTML = '<span class="emoji">?</span>';
    playerChoiceEl.className = 'choice-display';
    computerChoiceEl.className = 'choice-display';
    resultMessageEl.textContent = 'Make your choice!';
    resultMessageEl.className = 'result-message';
}

// Get computer's random choice
function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

// Determine winner
function determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return 'tie';
    }

    if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        return 'player';
    }

    return 'computer';
}

// Update display with choices
function updateDisplay(playerChoice, computerChoice) {
    // Update player choice
    playerChoiceEl.innerHTML = `<span class="emoji">${choiceEmojis[playerChoice]}</span>`;
    playerChoiceEl.classList.add(playerChoice, 'selected');

    // Update computer choice with delay for animation
    setTimeout(() => {
        computerChoiceEl.innerHTML = `<span class="emoji">${choiceEmojis[computerChoice]}</span>`;
        computerChoiceEl.classList.add(computerChoice, 'selected');
    }, 300);
}

// Update result message
function updateResultMessage(result, playerChoice, computerChoice) {
    let message = '';
    let className = 'result-message ';

    switch (result) {
        case 'player':
            message = `You Win! ${capitalize(playerChoice)} beats ${capitalize(computerChoice)}`;
            className += 'win';
            break;
        case 'computer':
            message = `You Lose! ${capitalize(computerChoice)} beats ${capitalize(playerChoice)}`;
            className += 'lose';
            break;
        case 'tie':
            message = `It's a Tie! Both chose ${capitalize(playerChoice)}`;
            className += 'tie';
            break;
    }

    resultMessageEl.textContent = message;
    resultMessageEl.className = className;
}

// Capitalize first letter
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Update scores
function updateScores(result) {
    if (result === 'player') {
        playerScore++;
        playerScoreEl.textContent = playerScore;
    } else if (result === 'computer') {
        computerScore++;
        computerScoreEl.textContent = computerScore;
    }
}

// Main game function
function playGame(playerChoice) {
    // Reset display first
    resetDisplay();

    // Get computer choice
    const computerChoice = getComputerChoice();

    // Update display with choices
    updateDisplay(playerChoice, computerChoice);

    // Determine winner
    const result = determineWinner(playerChoice, computerChoice);

    // Update result message with delay
    setTimeout(() => {
        updateResultMessage(result, playerChoice, computerChoice);
        updateScores(result);
    }, 600);
}

// Reset game
function resetGame() {
    playerScore = 0;
    computerScore = 0;
    playerScoreEl.textContent = '0';
    computerScoreEl.textContent = '0';
    resetDisplay();
}

// Initialize the game when page loads
init();
