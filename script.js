
let currentPlayer = "X";
let gameActive = true;

let board = ["", "", "", "", "", "", "", "", ""];

let scoreX = 0;
let scoreO = 0;
let draws = 0;

const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function makeMove(index) {

    if (board[index] !== "" || !gameActive) {
        return;
    }

    board[index] = currentPlayer;

    let cells = document.querySelectorAll(".cell");

    cells[index].innerHTML = currentPlayer;

    cells[index].style.color =
        currentPlayer === "X" ? "#2874c7" : "#d9534f";

    checkWinner();
}

function checkWinner() {

    let winner = false;

    for (let pattern of winningPatterns) {

        let [a, b, c] = pattern;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {
            winner = true;
            break;
        }
    }

    if (winner) {

        gameActive = false;

        document.getElementById("result").innerHTML =
            "Congratulations! Player " + currentPlayer + " Wins!";

        if (currentPlayer === "X") {
            scoreX++;
            document.getElementById("scoreX").innerHTML = scoreX;
        } else {
            scoreO++;
            document.getElementById("scoreO").innerHTML = scoreO;
        }

        return;
    }

    if (!board.includes("")) {

        gameActive = false;
        draws++;

        document.getElementById("result").innerHTML =
            "Game Draw! Well Played!";

        document.getElementById("draws").innerHTML = draws;

        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    document.getElementById("turn").innerHTML =
        "Player " + currentPlayer + "'s Turn";
}

function resetGame() {

    board = ["", "", "", "", "", "", "", "", ""];

    currentPlayer = "X";
    gameActive = true;

    document.querySelectorAll(".cell").forEach(function(cell) {
        cell.innerHTML = "";
    });

    document.getElementById("turn").innerHTML =
        "Player X's Turn";

    document.getElementById("result").innerHTML = "";
}
