const rows = 6
const columns = 7
const noPiece = ""
const bluePiece = "b"
const redPiece = "r"
const noEmptyField = -1

function getNewGameState() {
  return {
    board: Array(rows).fill(noPiece).map(el => Array(columns).fill(noPiece)),
    turnOfPlayerRed: true
  }
}

let state = getNewGameState()

function elt(type, attrs, ...children) {
  let node = document.createElement(type)
  Object.keys(attrs).forEach(key => {
    node.setAttribute(key, attrs[key])
  })
  for (let child of children) {
    if (typeof child != "string") node.appendChild(child)
    else node.appendChild(document.createTextNode(child))
  }
  return node
}

function removeChildren(element) {
  element.replaceChildren()
}

function appendPiece(field, piece) {
  const generatePiece = (color) => elt("div", { class: color + " piece"})
  removeChildren(field)
  switch (piece) {
    case bluePiece:
      field.appendChild(generatePiece("blue"))
      break
    case redPiece:
      field.appendChild(generatePiece("red"))
      break
    default:
      // nothing to do
  }
}

function getRowOfLowestEmptyField(column) {
  let row = rows - 1
  let fieldFound = false
  while (!fieldFound && row >= 0) {
    if (state.board[row][column] === noPiece) {
      fieldFound = true
    } else {
      row--
    }
  }
  return row
}

function columnHasCapacity(rowOfEmptyField) {
  return rowOfEmptyField > noEmptyField
}

function placePiece(event) {
  const column = event.currentTarget.dataset.column
  const rowOfEmptyField = getRowOfLowestEmptyField(column)
  if (columnHasCapacity(rowOfEmptyField)) {
    const piece = state.turnOfPlayerRed ? redPiece : bluePiece
    state.board[rowOfEmptyField][column] = piece
    state.turnOfPlayerRed = !state.turnOfPlayerRed
    updateGame()
  }
}

function showBoard() {
  const board = document.getElementsByClassName("board")[0]
  removeChildren(board)
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const field = elt("div", { class: "field", "data-column": column.toString() })
      field.addEventListener("click", placePiece)
      appendPiece(field, state.board[row][column])
      board.appendChild(field)
    }
  }
}

function updateCurrentPlayerInfo() {
  const currentPlayer = state.turnOfPlayerRed ? "Rot" : "Blau"
  const infoText = "Spieler " + currentPlayer + " ist am Zug."
  document.getElementById("current-player-info").innerText = infoText
}

function updateGame() {
  showBoard()
  updateCurrentPlayerInfo()
}

updateGame()
document.getElementById("new-game").addEventListener("click", (event) => {
  state = getNewGameState()
  updateGame()
})
