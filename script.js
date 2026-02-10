import DOM from "./DOM";

// Gameboard Object
const Gameboard = {
    rows: 3,
    columns: 3,
    board: [],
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
        } else {
            this.board[row][col] = marker;
        } return true;

    },
    isValidMove: function(row, col) {
        if (row < 0 || row >= this.rows) {
            return false;
        } else if (col < 0 || col >= this.columns) {
            return false;
        } else if (this.board[row][col] != null) {
            return false;
        } return true;
    },
    checkWinner: function() {
        const winningCombinations = [
            [[0,0], [0,1], [0,2]],
            [[1,0], [1,1], [1,2]],
            [[2,0], [2,1], [2,2]],
            [[0,0], [1,0], [2,0]],
            [[0,1], [1,1], [2,1]],
            [[0,2], [1,2], [2,2]],
            [[0,0], [1,1], [2,2]],
            [[0,2], [1,1], [2,0]]
        ]
    },
    isFull: function() {

    },

};

// Player Object Factory
function Player(name, marker) {
    return {name, marker};
}




