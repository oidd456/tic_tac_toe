const gameBoard = ( () => {
    let blocks = ["", "", "", "","","","","",""]  

    // neeed to add a function to see if board is full
    // need a reset function as well
    function getBoard() {
        return [...blocks];
    }

    function updateBoard(position, activePlayer) {
        if (blocks[position] !== "") return false
        blocks[position] = activePlayer;
        return true
    }

    function checkWin() {
        // roundCheck logic here, but refactored
        let col1 = [blocks[0], blocks[3], blocks[6]];
        let col2 = [blocks[1], blocks[4], blocks[7]];
        let col3 = [blocks[2], blocks[5], blocks[8]];
        let diag1 = [blocks[0], blocks[4], blocks[8]];
        let diag2 = [blocks[2], blocks[4], blocks[6]];
        let row1 = [blocks[0], blocks[1], blocks[2]];
        let row2 = [blocks[3], blocks[4], blocks[5]];
        let row3 = [blocks[6], blocks[7], blocks[8]];

        const allLines = [row1, row2, row3, col1, col2, col3, diag1, diag2];

        const winningLine = allLines.find(line => isWinningLine(line));
        
        if (winningLine) {
            return { won: true, winner: winningLine[0] };
        }
        return { won: false, winner: null };
    }

    function isWinningLine(line) {
        return line[0] !== "" && line.every(element => element === line[0]);
    }

    // Resets the board 
    function resetBoard() {
        blocks = ["", "", "", "","","","","",""];
    }

    // Check if board if full 
    function isBoardFull() {
        return blocks.every(block => block !== ""); 
    }

    return {getBoard, updateBoard, checkWin, resetBoard, isBoardFull};
}) ();

// Create gameController 
const gameController = (() => {
    let players = ["X","O"]
    let gameOver = false;

    // Figure out whos turn it is 
    let activePlayer = players[0]


    // Now the active player should be able to make the move 
    function makeMove(position) { // postion between 0-9
        // Ensure the game is still playing
        if (gameOver) return {success:false, message: "Game is Over"};

        const moved = gameBoard.updateBoard(position, activePlayer)

        // report invalid move
        if (!moved) {return {success:false, message: "Invalid move"}}

        if (moved) {
            // Update playre
            const playerWhoMoved = activePlayer;
            activePlayer = activePlayer === players[0] ? players[1] : players[0]

            // check Win
            const gameStatus = gameBoard.checkWin()
            if (gameStatus.won) {
                gameOver = true
                return {success:true, 
                    message: `Game over ${gameStatus.winner} won`,
                    currentPlayer : playerWhoMoved,
                    gameOver: true,
                    winner: gameStatus.winner};
            } 

            const tie = gameBoard.isBoardFull()
            if (tie) {
                gameOver = true;
                return { success: true,
                    message: "Game over, tie",
                    currentPlayer : playerWhoMoved,
                    gameOver: true,
                    isTie: true
                };
            }

            return {success: true, 
                message : "Move made",
                currentPlayer : playerWhoMoved,
                board: gameBoard.getBoard()
            }

        }

        }
    
    const resetGame = () => {
        gameBoard.resetBoard()
        activePlayer = players[0]
        gameOver = false
    }

    const getActivePlayer = () => activePlayer;

    return {makeMove, resetGame, getActivePlayer}
}) ();

const displayController = (() => {
    // For all data points
    function inputAction(e) {
        const dataInput = e.target.dataset.index 
        const statusOutput = document.querySelector(".status-message")
        const move = gameController.makeMove(parseInt(dataInput))
        if (move.success) {
            e.target.textContent = move.currentPlayer;
            statusOutput.textContent = move.message;
        } else {
            statusOutput.textContent = move.message
        }
    }

    const cells = document.querySelectorAll('.cell')
    cells.forEach(cell => {
        cell.addEventListener("click",inputAction)
    });

    function resetBoard() {
        gameController.resetGame();
        document.querySelectorAll(".cell").forEach(cell => {cell.textContent="";});
    }

    let btn = document.querySelector(".reset")
    btn.addEventListener("click",resetBoard)

    return {};
}) ();
