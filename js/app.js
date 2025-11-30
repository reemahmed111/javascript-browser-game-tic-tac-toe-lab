/*-------------------------------- Constants --------------------------------*/
const winningCombos = [
  [0, 1, 2], 
  [3, 4, 5],
  [6, 7, 8], 
  [0, 3, 6], 
  [1, 4, 7], 
  [2, 5, 8], 
  [0, 4, 8],
  [2, 4, 6]  
];


/*---------------------------- Variables (state) ----------------------------*/

let board;
let turn;
let winner;
let tie;
/*------------------------ Cached Element References ------------------------*/

const squareEls = document.querySelectorAll('.sqr');
const messageEl = document.getElementById('message');
const resetBtnEl = document.getElementById('reset');


console.log(squareEls)
console.log(messageEl)


/*-------------------------------- Functions --------------------------------*/

function init(){
    board = Array(9).fill(null);
    turn = 'X';
    winner = false;
    tie = false;
            
    render();
    console.log('init was called')
}


function render(){
updateBoard()
updatedMessage()
}


function updateBoard(){

board.forEach(function(cellValue, index) {
    squareEls[index].textContent = cellValue;
  });
}

function updatedMessage(){
    if(winner == false && tie == false) {
        messageEl.textContent = turn + ' turn';
    }
    else if(winner == false && tie == true) {
        messageEl.textContent = 'its a tie!!';
    }
    else {
        messageEl.textContent = turn + ' wins, YAYYYY!!'
    }
}

function handleClick(evt){

const index = Number(evt.target.id);
if (board[index] !== null || winner == true) return;

board[index] = turn;

checkForWinner();
checkForTie();
switchPlayerTurn();


render();
}


function placePiece(index) {
  board[index] = turn;
  console.log(board);
}


function checkForWinner() {
    winningCombos.forEach(combo => {
        const [a, b, c] = combo;

        if (
            board[a] !== null &&
            board[a] == board[b] &&
            board[a] ==board[c]
        ) {
            winner = true;
        }
    });
    console.log("winner:", winner);
}


function checkForTie() {
  if (winner) return;

  if (!board.includes(null)) {
    tie = true;
  }

  console.log("tie:", tie);
}


function switchPlayerTurn(){

    if (winner || tie) return;

    turn = turn === 'X' ? 'O' : 'X';
    console.log("turn:", turn);
}
/*----------------------------- Event Listeners -----------------------------*/

squareEls.forEach(square => {
    square.addEventListener('click', handleClick);
})


resetBtnEl.addEventListener('click', init)


init();

