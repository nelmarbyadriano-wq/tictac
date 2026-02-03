class TicTacToe {

    constructor() {

        this.board = ["", "", "", "", "", "", "", "", ""];

        this.currentPlayer = "X";

        this.cells = document.querySelectorAll(".cell");

        this.statusText = document.getElementById("status");

        this.resetBtn = document.getElementById("resetBtn");

        this.winningCombinations = [

            [0,1,2],

            [3,4,5],

            [6,7,8],

            [0,3,6],

            [1,4,7],

            [2,5,8],

            [0,4,8],

            [2,4,6]

        ];

        this.init();

    }

    // Step 5 — Initialize

    init() {

        this.cells.forEach(cell => {

            cell.addEventListener("click", (e) => this.handleClick(e));

        });

        this.resetBtn.addEventListener("click", () => this.resetGame());

        this.updateStatus();

    }

    // Step 6 — Handle Player Click

    handleClick(event) {

        const index = event.target.dataset.index;

        if (this.board[index] !== "") return;

        this.board[index] = this.currentPlayer;

        event.target.textContent = this.currentPlayer;

        this.checkWinner();

    }

    // Step 6 — Check Winner

    checkWinner() {

        for (let combo of this.winningCombinations) {

            const [a, b, c] = combo;

            if (

                this.board[a] &&

                this.board[a] === this.board[b] &&

                this.board[a] === this.board[c]

            ) {

                this.statusText.textContent = `Player ${this.currentPlayer} Wins!`;

                this.disableBoard();

                return;

            }

        }

        if (!this.board.includes("")) {

            this.statusText.textContent = "It's a Draw!";

            return;

        }

        this.switchPlayer();

    }

    // Step 7 — Switch Player

    switchPlayer() {

        this.currentPlayer = this.currentPlayer === "X" ? "O" : "X";

        this.updateStatus();

    }

    updateStatus() {

        this.statusText.textContent = `Player ${this.currentPlayer}'s Turn`;

    }

    // Disable board when finished

    disableBoard() {

        this.cells.forEach(cell => cell.style.pointerEvents = "none");

    }

    // Step 8 — Reset Game

    resetGame() {

        this.board = ["", "", "", "", "", "", "", "", ""];

        this.currentPlayer = "X";

        this.cells.forEach(cell => {

            cell.textContent = "";

            cell.style.pointerEvents = "auto";

        });

        this.updateStatus();

    }

}

// Step 9 — Create the Game Object

const game = new TicTacToe();
 