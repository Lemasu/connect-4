import { connect4Winner } from "./helpers/winner.js"

const rows = 6
const columns = 7
const noPiece = ""
const playerBlue = "b"
const playerRed = "r"
const noEmptyField = -1

function getNewGameState() {
  return {
    board: Array(rows).fill(noPiece).map(el => Array(columns).fill(noPiece)),
    currentPlayer: playerRed,
    winner: noPiece
  }
}

let state = getNewGameState()

function switchCurrentPlayer() {
  if (state.currentPlayer === playerRed) {
    state.currentPlayer = playerBlue
  } else {
    state.currentPlayer = playerRed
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

function getColumnOfField(field) {
  if (Array.from(field.classList).includes("piece")) {
    field = field.parentElement
  }
  const fields = document.getElementsByClassName("board")[0].children
  let foundField = false
  let i = 0
  let column = 0
  while (!foundField && i < fields.length) {
    if (field === fields.item(i)) {
      foundField = true
    } else {
      column = (column + 1) % columns
    }
    i++
  }
  if (!foundField) {
    throw new Error("The clicked field is not part of the board.")
  }
  return column
}

function placePiece(event) {
  console.log("Hallo")
  const column = getColumnOfField(event.target)
  const rowOfEmptyField = getRowOfLowestEmptyField(column)
  if (state.winner === noPiece && columnHasCapacity(rowOfEmptyField)) {
    state.board[rowOfEmptyField][column] = state.currentPlayer
    switchCurrentPlayer()
    updateGame()
  }
}

function handleWin() {
  if (connect4Winner(playerRed, state.board)) {
    state.winner = playerRed
  }
  if (connect4Winner(playerBlue, state.board)) {
    state.winner = playerBlue
  }
}

function updateGame() {
  handleWin()
  root.render(
    parseSJDON([App])
  )
}

async function loadGame() {
  const loadedGameState = localStorage.getItem("state")
  state = JSON.parse(loadedGameState)
  updateGame()
}

async function saveGame() {
  localStorage.setItem("state", JSON.stringify(state))
}

function newGame() {
  state = getNewGameState()
  updateGame()
}

const Field = sjdon(({ type }) => {
  function generateFieldElement(classNames) {
    return ["div", { class: classNames }]
  }

  function appendPieceToField(field, pieceType) {
    const appendPiece = (color) => field.push(generateFieldElement("piece " + color))
    switch (pieceType) {
      case playerRed:
        appendPiece("red")
        break
      case playerBlue:
        appendPiece("blue")
        break
      default:
      // append no piece, if field is empty
    }
  }

  const field = generateFieldElement("field")
  appendPieceToField(field, type)
  return (field)
})

const Board = sjdon(({ board, placePieceHandler }) => {
  let flatBoard = [].concat(...board)
  let fields = flatBoard.map((type) => [Field, { type }])
  return (
    ["div", { className: "board", onClick: placePieceHandler }, ...fields]
  )
})

const ControlPanel = sjdon(({ loadGameHandler, saveGameHandler, newGameHandler }) => (
  ["div",
    ["button", { onClick: loadGameHandler}, "Laden"],
    ["button", { onClick: saveGameHandler}, "Speichern"],
    ["button", { onClick: newGameHandler}, "Neues Spiel"]]
))

const PlayerInfo = sjdon(({ currentPlayer, winner }) => {
  const getPlayerName = (color) => color === playerRed ? "Rot" : "Blau"
  let infoText = "Spieler " + getPlayerName(currentPlayer) + " ist am Zug."
  if (winner !== noPiece) {
    infoText = getPlayerName(winner) + " hat gewonnen"
  }
  return (
    ["div", ["p", infoText]]
  )
})

const App = sjdon(() => (
  ["div", { style: { background: "#fc3", padding: "0.5rem" } },
    ["h1", "Vier gewinnt", { className: "title" }],
    ["h2", { style: { textAlign: "right" } }, "React-Variante"],
    [Board, { board: state.board, placePieceHandler: placePiece }],
    [ControlPanel, { loadGameHandler: loadGame, saveGameHandler: saveGame, newGameHandler: newGame }],
    [PlayerInfo, { currentPlayer: state.currentPlayer, winner: state.winner }]]
))


const root = createRoot(document.getElementById('root'))

root.render(
  parseSJDON([App])
)
