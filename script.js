// Gameboard Object
const Gameboard = {
    rows: 3,
    columns: 3,
    board: [],
    winningCombinations: [
        [[0,0], [0,1], [0,2]],
        [[1,0], [1,1], [1,2]],
        [[2,0], [2,1], [2,2]],
        [[0,0], [1,0], [2,0]],
        [[0,1], [1,1], [2,1]],
        [[0,2], [1,2], [2,2]],
        [[0,0], [1,1], [2,2]],
        [[0,2], [1,1], [2,0]]
    ],
    initBoard: function() {
        for (let i = 0; i < this.rows; i++) {
            this.board[i] = [];
            for (let j = 0; j < this.columns; j++) {
                this.board[i][j] = null;
            }
        }
    },
    placeMarker: function(row, col, marker) {
        const placementCheck = this.isValidMove(row, col);
        if(!placementCheck) {
            return false;
        } 
        this.board[row][col] = marker;
        return true;
    },
    isValidMove: function(row, col) {
        if (row < 0 || row >= this.rows) {
            return false;
        } else if (col < 0 || col >= this.columns) {
            return false;
        } else if (this.board[row][col] !== null) {
            return false;
        } return true;
    },
    checkWinner: function() {
        for (const combination of this.winningCombinations) {
            const first = combination[0];
            const second = combination[1];
            const third = combination[2];

            const firstVal = this.board[first[0]][first[1]];
            const secondVal = this.board[second[0]][second[1]];
            const thirdVal = this.board[third[0]][third[1]];

            if (!firstVal) {
                continue;
            };

            if ((firstVal === secondVal) && (firstVal === thirdVal)) {
                return firstVal;
            };
        };

        return null;
    },
    isFull: function() {
        for (let i = 0; i < this.rows; i++) {
            for (let j = 0; j < this.columns; j++) {
                if (this.board[i][j] === null) {
                    return false;
                };
            };
        };
        
        return true;
    },
};

// Player Object Factory
function Player(name, marker) {
    return {name, marker};
}

// Game Controller

const GameController = (() => {
    let players;
    let currentPlayer;
    let gameOver;
    let winner;

    const startGame = (playerOneName, playerTwoName) => {
        const player1 = Player(playerOneName, "X");
        const player2 = Player(playerTwoName, "O");
        players = [player1, player2];
        currentPlayer = players[0];
        gameOver = false;
        winner = null;

        Gameboard.initBoard();

        return players;
    };

    const playTurn = (row, col) => {
        if (gameOver) {
            return {status: "finished"};
        };

        const placed = Gameboard.placeMarker(row, col, currentPlayer.marker);

        if (!placed) {
            return {status: "invalid"}; 
        };

        if (Gameboard.checkWinner()) {
            winner = currentPlayer;
            gameOver = true;

            return {status: "win", winner};
        } 
        
        if (Gameboard.isFull()) {
            gameOver = true;

            return {status: "tie"};
        } 
        
        // switching players
        currentPlayer = currentPlayer === players[0]
        ? players[1]
        : players[0];

        return {status: "continue"};
    };

    const getCurrentPlayer = () => {
        return currentPlayer;
    };

    const getWinner = () => {
        return winner;
    };

    const isGameOver = () => {
        return gameOver;
    };

    return {startGame, playTurn, getCurrentPlayer, getWinner, isGameOver};
})();




