import { connect4Winner } from "./helpers/winner.js"
import { rows, columns, noPiece, playerRed, playerBlue, noEmptyField, saveGameKey } from "./helpers/constants.js"
import { Board } from "./components/Board.js"
import { ControlPanel } from "./components/ControlPanel.js"
import { PlayerInfo } from "./components/PlayerInfo.js"
import { setInList, setInObj } from "./helpers/immutableDataStructures.js"

function getNewGame() {
  return {
    state: {
      board: Array(rows).fill(noPiece).map(el => Array(columns).fill(noPiece)),
      currentPlayer: playerRed,
      winner: noPiece
    },
    stateSeq: []
  }
}

let { state, stateSeq } = getNewGame()

function switchCurrentPlayer(oldCurrentPlayer) {
  let newCurrentPlayer = playerRed
  if (oldCurrentPlayer === playerRed) {
    newCurrentPlayer = playerBlue
  }
  return newCurrentPlayer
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
    stateSeq.push(state)
    const newBoard = state.board.concat()
    newBoard[rowOfEmptyField] = setInList(state.board[rowOfEmptyField], column, state.currentPlayer)
    const newCurrentPlayer = switchCurrentPlayer(state.currentPlayer)
    state = setInObj(state, "board", newBoard)
    state = setInObj(state, "currentPlayer", newCurrentPlayer)
    updateGame()
  }
}

function handleWin() {
  const attribute = "winner"
  if (connect4Winner(playerRed, state.board)) {
    state.winner = setInObj(state, attribute, playerRed)
  }
  if (connect4Winner(playerBlue, state.board)) {
    state.winner = setInObj(state, attribute, playerBlue)
  }
}

function updateGame() {
  handleWin()
  root.render(
    parseSJDON([App])
  )
}

function undoLastTurn() {
  if (stateSeq.length > 0) {
    state = stateSeq.pop()
    updateGame()
  }
}

async function loadGame() {
  const loadedGameState = localStorage.getItem(saveGameKey)
  if (loadedGameState !== null) {
    ({ state, stateSeq } = JSON.parse(loadedGameState))
    updateGame()
  }
}

async function saveGame() {
  localStorage.setItem(saveGameKey, JSON.stringify({ state, stateSeq }))
}

function newGame() {
  ({ state, stateSeq } = getNewGame())
  updateGame()
}

const App = sjdon(() => (
  ["div", { style: { background: "#fc3", padding: "0.5rem" } },
    ["h1", "Vier gewinnt", { className: "title" }],
    ["h2", { style: { textAlign: "right" } }, "React-Variante"],
    [Board, { board: state.board, placePieceHandler: placePiece }],
    [ControlPanel, { undoLastTurnHandler: undoLastTurn, loadGameHandler: loadGame, saveGameHandler: saveGame, newGameHandler: newGame }],
    [PlayerInfo, { currentPlayer: state.currentPlayer, winner: state.winner }]]
))


const root = createRoot(document.getElementById('root'))

root.render(
  parseSJDON([App])
)
