"use strict";

class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
        this.currentPlayer = "X";
        this.winner = null;
        this.gameOver = false;
        this.board = [
            ["", "", ""],
            ["", "", ""],
            ["", "", ""]
        ];
        this.squareSize = canvas.width / 3;
        this.drawBoard();
    }
    get isDraw() {
        if (this.winner !== null) {
            return false;
        }
        for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 3; col++) {
                if (this.board[row][col] === "") {
                    return false;
                }
            }
        }
        this.gameOver = true;
        return true;
    }
    takeTurn(x, y) {
        if (this.gameOver) {
            return;
        }
        const col = Math.floor(x / this.squareSize);
        const row = Math.floor(y / this.squareSize);
        if (row < 0 || row > 2 || col < 0 || col > 2) {
            return;
        }
        if (this.board[row][col] !== "") {
            return;
        }
        this.board[row][col] = this.currentPlayer;
        this.drawMark(row, col, this.currentPlayer);
        if (this.checkWinner()) {
            this.gameOver = true;
            return;
        }
        if (this.isDraw) {
            this.gameOver = true;
            return;
        }
        this.currentPlayer = this.currentPlayer === "X" ? "O" : "X";
    }
    checkWinner() {
        const winningLines = [
            [[0, 0], [0, 1], [0, 2]],
            [[1, 0], [1, 1], [1, 2]],
            [[2, 0], [2, 1], [2, 2]],

            [[0, 0], [1, 0], [2, 0]],
            [[0, 1], [1, 1], [2, 1]],
            [[0, 2], [1, 2], [2, 2]],

            [[0, 0], [1, 1], [2, 2]],
            [[0, 2], [1, 1], [2, 0]]
        ];
        for (const line of winningLines) {
            const first = this.board[line[0][0]][line[0][1]];
            const second = this.board[line[1][0]][line[1][1]];
            const third = this.board[line[2][0]][line[2][1]];
            if (first !== "" && first === second && second === third) {
                this.winner = first;
                this.gameOver = true;
                return true;
            }
        }
        return false;
    }
    drawBoard() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.strokeStyle = "black";
        this.ctx.lineWidth = 2;
        for (let i = 1; i < 3; i++) {
            this.ctx.beginPath();
            this.ctx.moveTo(i * this.squareSize, 0);
            this.ctx.lineTo(i * this.squareSize, this.canvas.height);
            this.ctx.stroke();
            this.ctx.beginPath();
            this.ctx.moveTo(0, i * this.squareSize);
            this.ctx.lineTo(this.canvas.width, i * this.squareSize);
            this.ctx.stroke();
        }
    }
    drawMark(row, col, mark) {
        const centerX = col * this.squareSize + this.squareSize / 2;
        const centerY = row * this.squareSize + this.squareSize / 2;
        this.ctx.font = "64px Arial";
        this.ctx.textAlign = "center";
        this.ctx.textBaseline = "middle";
        this.ctx.fillStyle = "cornflowerblue";
        this.ctx.fillText(mark, centerX, centerY);
    }
}