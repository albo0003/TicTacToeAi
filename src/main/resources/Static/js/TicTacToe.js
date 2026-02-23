let table = document.createElement("table")

let isX = true;
let spaces = []
let board = new Array(9).fill(undefined);

//let human = "O";
const chooseXOrOInput = document.createElement("input")
chooseXOrOInput.placeholder = "X or O"
chooseXOrOInput.value = "X"
document.body.appendChild(chooseXOrOInput)
chooseXOrOInput.addEventListener("change", resetBoard)

const chooseMaxDepthInput = document.createElement("input");
chooseMaxDepthInput.placeholder = "Choose Depth"
chooseMaxDepthInput.value = "5";
document.body.appendChild(chooseMaxDepthInput)
chooseMaxDepthInput.addEventListener("change", resetBoard)

const winningPositions = [
    [0, 1, 2],//left to right, up
    [6, 7, 8],//left to right,down
    [0, 3, 6],//up to down, left
    [2, 5, 8],//up to down, right
    [0, 4, 8],//cross, top left to down right
    [2, 4, 6],//cross, top right to down left
    [1, 4, 7],//straight middle, top to bottom
    [3, 4, 5],//straight middle, left to right
];

//let maxDepth = 1;

let player1UsingX;
let player2UsingO;

function makeBoard(){
    table = document.createElement("table")
    document.body.appendChild(table)
    for(let i = 0; i < 3; i++){
        const row = document.createElement("tr")
        table.appendChild(row)
        for (let j = 0; j < 3; j++){
            const cell = document.createElement("th")
            row.appendChild(cell)

            const space = document.createElement("div")
            cell.appendChild(space)
            space.className = "clickable-x"
            space.innerText += ""
            spaces.push(space)

            space.addEventListener("click", () => clickSpace(space))
        }
    }
}
function clickSpace(space){
    if(checkIfSomeoneWon(board) !== undefined)
        return;
    if(space.innerText === ""){
        if(isX){
            space.innerText = "X"
            board[spaces.indexOf(space)] = "X"
        }
        else{
            space.innerText = "O"
            board[spaces.indexOf(space)] = "O"
        }
        isX = !isX

        //console.log(checkIfSomeoneWon(spaces));

        aiMove()
    }
}
function resetBoard(){
    isX = true
    spaces.map((space) => space.innerText = "")
    board = new Array(9).fill(undefined);

    aiMove()
}
function aiMove(){
    if((isX && chooseXOrOInput.value === "O") || (!isX && chooseXOrOInput.value === "X") || (chooseXOrOInput.value !== "X" && chooseXOrOInput.value !== "O")){
        let nextMove = MinMaxAlphaBeta(board, parseInt(chooseMaxDepthInput.value), true)
        console.log("nextmove" +  nextMove)
        if(nextMove !== undefined)
            clickSpace(spaces[nextMove])
    }
}

function MinMaxAlphaBeta(currentBoard, depth, isMaximizing){
    const winner = checkIfSomeoneWon(currentBoard);
    if(winner !== undefined){
        if(depth === parseInt(chooseMaxDepthInput.value)){
            return undefined;
        }
        //console.log("someoneWon" + currentBoard + depth + "winner" + winner)
        if((winner === "X" && isX) || (winner === "O" && !isX))
            return 1;
        else
            return -1;
    }
    if(depth !== parseInt(chooseMaxDepthInput.value) && (!currentBoard.includes(undefined)|| depth === 0)){
        //console.log("out of place")
        return 0;
    }


    if(isMaximizing){
        let maxValue = -Infinity
        let bestMove;
        for(let i = 0; i < currentBoard.length; i++){
            if(currentBoard[i] === undefined){
                let newBoard = [...currentBoard]
                if(isX)
                    newBoard[i] = "X"
                else
                    newBoard[i] = "O"

                const value = MinMaxAlphaBeta(newBoard, depth -1, !isMaximizing)
                if(value > maxValue){
                    maxValue = value;
                    bestMove = i;

                }
            }
        }
        if(depth === parseInt(chooseMaxDepthInput.value)){
            //console.log(currentBoard)
            return bestMove
        }

        return maxValue;
    }
    else {
        let minValue = Infinity
        let bestMove;
        for(let i = 0; i < currentBoard.length; i++){
            if(currentBoard[i] === undefined){
                let newBoard = [...currentBoard]
                if(!isX)
                    newBoard[i] = "X"
                else
                    newBoard[i] = "O"

                const value = MinMaxAlphaBeta(newBoard, depth -1, !isMaximizing)
                if(value < minValue){
                    minValue = value;
                    bestMove = i;
                }
            }
        }
        if(depth === parseInt(chooseMaxDepthInput.value)){
           // console.log(currentBoard)
            return bestMove
        }
        return minValue
    }
}
function checkIfSomeoneWon(board){
    let winningPlayer = undefined;
    winningPositions.map((position) => {
        if(winningPlayer !== undefined)
            return;

        let currentChecker = undefined;
        for (let i = 0; i < position.length; i++){
            if(board[position[i]] === undefined || (i !== 0 && board[position[i]] !== currentChecker)){
                return;
            }
            if(i === 0){
                currentChecker = board[position[i]];
            }
            if(i === position.length - 1){
                winningPlayer = currentChecker;
                return;
            }
        }
    })
    return winningPlayer;
}
makeBoard()
const resetButton = document.createElement("button")
resetButton.innerText = "reset"
document.body.appendChild(resetButton)
resetButton.addEventListener("click", resetBoard)
resetBoard()

