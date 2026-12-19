import { connect4Winner } from "./helpers/winner.js"
import { rows, columns, noPiece, playerRed, playerBlue, noEmptyField } from "./helpers/constants.js"
import { Board } from "./components/Board.js"
import { ControlPanel } from "./components/ControlPanel.js"
import { PlayerInfo } from "./components/PlayerInfo.js"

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
  if (state.winner !== noPiece) {
    return
  }
  const column = getColumnOfField(event.target)
  const rowOfEmptyField = getRowOfLowestEmptyField(column)
  if (columnHasCapacity(rowOfEmptyField)) {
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
