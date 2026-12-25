let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let running = true;

const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

const boardDiv = document.getElementById("board");
const statusText = document.getElementById("statusText");

boardDiv.innerHTML = board
  .map((_, i) => `<div class="cell" onclick="makeMove(${i})"></div>`)
  .join("");

function makeMove(i) {
  if (!running || board[i] !== "") return;

  board[i] = currentPlayer;
  boardDiv.children[i].innerText = currentPlayer;

  if (checkWinner()) {
    statusText.innerText = `Player ${currentPlayer} Wins!`;
    
    // XP reward
    if (typeof addXP === "function") addXP(20);

    running = false;
    return;
  }

  if (!board.includes("")) {
    statusText.innerText = "Draw!";
    running = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.innerText = `Player ${currentPlayer}'s Turn`;
}

function checkWinner() {
  return winPatterns.some(pattern =>
    pattern.every(idx => board[idx] === currentPlayer)
  );
}
