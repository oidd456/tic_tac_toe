function gameboard() {
    let blocks = ["", "", "", "","","","","",""]  

    // Build function to update block 
    function updateBlock(index, value) {
        if (blocks[index] === "") {
            blocks[index] = value;
            return true
        } else {
            return false
        }
    }

    function checkWin() {
        let (outcome, win) = roundCheck(blocks) 
        if (win) {
            blocks.forEach(element => element = "")
            return `Game is won by ${win}`
        }
    }

    function getBoard() {
        return blocks;
    }

    return {getBoard, updateBlock, checkWin};
}

// Build a funnction to understand if a game is won 

function roundCheck(blocks) {
    let row1 = [blocks[0], blocks[1], blocks[2]]
    let row2 = [blocks[3], blocks[4], blocks[5]]
    let row3 = [blocks[6], blocks[7], blocks[8]]

    let colA = [blocks[0],blocks[3],blocks[6]]
    let colB = [blocks[1],blocks[4],blocks[7]]
    let colC = [blocks[2],blocks[5],blocks[8]]

    let diagA = [blocks[0], blocks[4], blocks[8]]
    let diagB = [blocks[2], blocks[4], blocks[6]]

    const allLines = [colA, colB, colC, diagA, diagB, row1,row2,row3]
    const winningLine = allLines.find(line => isWinningLine(line))

    if (winningLine) {
        return {won: true, winner: winningLine[0]}
    } else {
        return {won: false, winner: null }
    }
}

function isWinningLine(line) {
    return line[0] !== "" && line.every(element => element === line[0])
}
