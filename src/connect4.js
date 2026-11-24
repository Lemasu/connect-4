const rows = 6
const columns = 7
const noPiece = ""
const bluePiece = "b"
const redPiece = "r"

let state = Array(rows).fill(noPiece).map(el => Array(columns).fill(noPiece))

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

function getRandomNumber(upperBound) {
  return Math.round(Math.random() * upperBound)
}

function showBoard() {
  const board = document.getElementsByClassName("board")[0]
  removeChildren(board)
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const field = elt("div", { class: "field" })
      appendPiece(field, state[row][column])
      board.appendChild(field)
    }
  }
}

showBoard()
setInterval(() => {
  const selectNewState = () => {
    const piece = Math.random()
    let newState = noPiece
    if (piece < 1/3) {
      newState = bluePiece
    } else if (piece < 2/3) {
      newState = redPiece
    }
    return newState
  }
  const row = getRandomNumber(rows - 1)
  const column = getRandomNumber(columns - 1)
  const oldState = state[row][column]
  let newState
  do {
    newState = selectNewState()
  } while (newState === oldState)
  state[row][column] = newState
  showBoard()
}, 1000)
