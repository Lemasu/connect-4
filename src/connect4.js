const piecePlacer = {
  nextPieceIsBlue: true,
  numOfPlacedPieces: 0,

  placePieceOnField: function (field) {
    const color = this.nextPieceIsBlue ? "blue" : "red"
    const piece = elt("div", { class: color + " piece" })
    field.appendChild(piece)
    this.nextPieceIsBlue = !this.nextPieceIsBlue
    this.numOfPlacedPieces++
  },

  placePieceRandomlyOnField: function (field, currentField, numOfFields) {
    if (currentField === numOfFields - 2 && this.numOfPlacedPieces === 0) {
      this.placePieceOnField(field)
    } else if (currentField === numOfFields - 1 && this.numOfPlacedPieces === 1) {
      this.placePieceOnField(field)
    } else if (Math.random() < 0.2) {
      this.placePieceOnField(field)
    }
  }
}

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

function showBoard() {
  const rows = 6
  const columns = 7
  const numOfFields = rows * columns
  const board = document.getElementsByClassName("board")[0]
  for (let i = 0; i < numOfFields; i++) {
    const field = elt("div", { class: "field" })
    piecePlacer.placePieceRandomlyOnField(field, i, numOfFields)
    board.appendChild(field)
  }
}

showBoard()
