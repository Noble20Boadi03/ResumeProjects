// deposit amount
// select how many lines
// choose amount
// spin
// check if user won
// give user their winnings
// play again or quit

const prompt = require('prompt-sync')();

const COLS = 3;
const ROWS = 3;

let balance = 0;
let depositAmount = 0;
let linesToBet = 0;
let betAmount = 0;

const SYMBOLS_COUNT = {
  A : 3,
  B : 4,
  C : 6,
  D : 5
}

const SYMBOLS_VALUE = {
  A : 10,
  B : 8,
  C : 6,
  D : 4
}

function deposit(){
  while(true){
    depositAmount = JSON.parse(prompt('Enter deposit amount :'));

    if(depositAmount <= 0 || isNaN(depositAmount)){
      console.log('Input is invalid, please retry');
    } else {
      balance += depositAmount;
      return depositAmount;
    }
  }
};

function numOfLines() {
  while(true){
    linesToBet = JSON.parse(prompt('Enter number of lines you want to bet on: '));

    if(isNaN(linesToBet) || linesToBet <= 0 || linesToBet > 3){
      console.log('Invalid input. Please try again')
    } else {
      return linesToBet;
    }
  }
};

function chooseAmount() {
  while(true){
    betAmount = JSON.parse(prompt('Enter your bet amount: '));

    if(isNaN(betAmount) || betAmount <= 0 || betAmount > depositAmount/linesToBet){
      console.log('Input invalid, pls try again');
    } else {
      return betAmount;
    }
  }
};

function spin(){
let winnings = 0;

// create the pot and every ball
  const symbols = [];
  for(const [symbol,count] of Object.entries(SYMBOLS_COUNT)){
    for(let i = 0; i < count; i++){
      symbols.push(symbol);
    }
  }
    console.log(symbols);

// transfer ball to anothe pot, when u pick a ball, u splice 
// from the new pot and u put it in its column

const reels = [];

for(let i = 0; i < COLS; i++){
  reels.push([]);
  const pickingPot = [...symbols];
  for(let j = 0; j < ROWS; j++){
    const randomIndex = Math.floor(Math.random() * pickingPot.length);
    const selectedSymbol = pickingPot[randomIndex];
    reels[i].push(selectedSymbol);
    pickingPot.splice(randomIndex, 1);
  }
}
console.log(reels);

//transpose to get rows
  let rows = [];
  for(let i = 0; i < ROWS; i++){
    rows.push([]);
    for(let j = 0; j < COLS; j++){
      rows[i].push(reels[j][i]);
    }
  }
  console.log(rows);

//print the outcome to look nice
  for(const row of rows){
    let rowString ='';
    for(const [i, symbol] of row.entries()){
      rowString += symbol;
      if(i != row.length - 1){
        rowString += ' | ';
      }
    }
    console.log(rowString);
  }


  for(const row of rows){
    const firstSymbol = row[0];
    let allSame = true;
    for(const symbol of row){
      if(symbol !== firstSymbol){
        allSame = false;
        break;
    }
  }
    if(allSame){
      winnings += betAmount * SYMBOLS_VALUE[firstSymbol];
    }
  };
  console.log('Congratulations, you won $' + winnings); 
  balance += winnings; 
}

while(true){
  deposit();
  numOfLines();
  chooseAmount();
  balance -= betAmount * linesToBet;
  spin();
  console.log(balance);

  if(balance <= 0){
    console.log("You seem to be out of Cash");
    break;
  }
  const askToContinue = prompt('Do you wish to continue: (y/n)?');
  if(askToContinue !== 'y'){
    console.log('Goodbye');
    break;
  }
}
