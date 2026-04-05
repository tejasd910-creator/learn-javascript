let randomNumber = parseInt(Math.random() * 100 + 1);

const submit = document.querySelector('#subt');
const userInput = document.querySelector('#guessField');
const guessSlot = document.querySelector('.guesses');
const remaining = document.querySelector('.lastResult');
const lowOrHi = document.querySelector('.lowOrHi');
const startOver = document.querySelector('.resultParas');

const p = document.createElement('p');

let preGuess = [];
let numGuess = 0;

let playGame = true;

if (playGame) {
  submit.addEventListener('click', function (e) {
    e.preventDefault();
    const guess = userInput.value;
    validateGuess(guess);
  });
}

function validateGuess(guess) {
  //check if input is valid or not
  if (isNaN(guess)) {
    alert('Enter a valid number');
  } else if (guess < 1) {
    alert('Please enter a number greater than 1');
  } else if (guess > 100) {
    alert('Please enter a number less than 100');
  } else {
    preGuess.push(guess);
    if (numGuess > 9) {
      displayGuess(guess);
      displayMessage(`Game Over, Random number was ${randomNumber}`);
      endGame();
    } else {
      displayGuess(guess);
      checkGuess(guess);
    }
  }
}

function checkGuess(guess) {
  //check if input same as random value or not
  if (guess === randomNumber) {
    displayMessage(`Correct! You Won `);
    endGame();
  } else if (guess < randomNumber) {
    displayMessage(`Your guess is TOO LOW `);
  } else {
    displayMessage(`Your guess is TOO HIGH `);
  }
}

function displayGuess(guess) {
  //reset userinput and update all values
  userInput.value = '';
  guessSlot.innerHTML += `${guess} `;
  numGuess++;
  remaining.innerHTML = `${10 - numGuess}, `;
}

function displayMessage(message) {
  //display message on your screen
  lowOrHi.innerHTML = `<h2>${message}</h2>`;
}

function endGame() {
  // end the game
  userInput.value = '';
  userInput.setAttribute('disabled', ''); // setAttribute is a key value pair and to diasbled do not set value
  p.classList.add('button');
  p.innerHTML = `<h2 id="newGame">Start New Game<h2>`;
  startOver.appendChild(p);
  playGame = false;
  newGame();
}

function newGame() {
  // restart the game
  const newGameButton = document.querySelector('#newGame');
  newGameButton.addEventListener('click', function (e) {
    randomNumber = parseInt(Math.random() * 100 + 1);
    preGuess = [];
    numGuess = 1;
    guessSlot.innerHTML = '';
    remaining.innerHTML = `${11 - numGuess}, `;
    userInput.removeAttribute('disabled');
    startOver.removeChild(p);
    displayMessage('');

    playGame = true;
  });
}
