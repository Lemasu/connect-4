const rows = 6
const columns = 7
const noPiece = ""
const bluePiece = "b"
const redPiece = "r"

function getNewGameState() {
  return {
    board: Array(rows).fill(noPiece).map(el => Array(columns).fill(noPiece)),
    turnOfPlayerBlue: true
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

function placePiece(event) {
  const dataset = event.currentTarget.dataset
  state.board[dataset.row][dataset.column] = state.turnOfPlayerBlue ? bluePiece : redPiece
  state.turnOfPlayerBlue = !state.turnOfPlayerBlue
  showBoard()
}

function showBoard() {
  const board = document.getElementsByClassName("board")[0]
  removeChildren(board)
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const field = elt("div", { class: "field", "data-row": row.toString(), "data-column": column.toString() })
      field.addEventListener("click", placePiece)
      appendPiece(field, state.board[row][column])
      board.appendChild(field)
    }
  }
}

showBoard()
