let table = document.createElement("table")

let isX = true;
let spaces = []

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
    if(space.innerText === ""){
        if(isX)
            space.innerText = "X"
        else
            space.innerText = "O"
        isX = !isX
    }
}
function resetBoard(){
    isX = true
    spaces.map((space) => space.innerText = "")
}
makeBoard()
const resetButton = document.createElement("button")
resetButton.innerText = "reset"
document.body.appendChild(resetButton)
resetButton.addEventListener("click", resetBoard)