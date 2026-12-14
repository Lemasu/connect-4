import { connect4Winner } from "./winner.js"
import { render } from "./render.js"

const rows = 6
const columns = 7
const noPiece = ""
const playerBlue = "b"
const playerRed = "r"
const noEmptyField = -1
const service = "http://localhost:3000/api/data/c4state?api-key=c4game"

function getNewGameState() {
  return {
    board: Array(rows).fill(noPiece).map(el => Array(columns).fill(noPiece)),
    currentPlayer: playerRed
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

function getBoard() {
  return document.getElementsByClassName("board")[0]
}

function switchCurrentPlayer() {
  if (state.currentPlayer === playerRed) {
    state.currentPlayer = playerBlue
  } else {
    state.currentPlayer = playerRed
  }
}

function generateBoardElement(classNames, column) {
  return ["div", { class: classNames, "data-column": column }]
}

function appendPieceToField(field, piece, column) {
  const appendPiece = (color) => field.push(generateBoardElement(color + " piece", column))
  switch (piece) {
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
  const column = event.target.dataset.column
  const rowOfEmptyField = getRowOfLowestEmptyField(column)
  if (columnHasCapacity(rowOfEmptyField)) {
    state.board[rowOfEmptyField][column] = state.currentPlayer
    switchCurrentPlayer()
    updateGame()
  }
}

function showBoard() {
  const boardContainer = document.getElementsByClassName("board-container")[0]
  const board = ["div", { class: "board" }]
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const columnAsString = column.toString()
      const field = generateBoardElement("field", columnAsString)
      appendPieceToField(field, state.board[row][column], columnAsString)
      board.push(field)
    }
  }
  boardContainer.innerHTML = render(board)
}

function updateCurrentPlayerInfo() {
  const currentPlayer = state.currentPlayer === playerRed ? "Rot" : "Blau"
  const infoText = "Spieler " + currentPlayer + " ist am Zug."
  document.getElementById("current-player-info").innerText = infoText
}

function handleWin() {
  const playerRedWon = connect4Winner(playerRed, state.board)
  const playerBlueWon = connect4Winner(playerBlue, state.board)
  const winnerInfoLabel = document.getElementById("winner-info")
  winnerInfoLabel.innerText = ""
  if (playerRedWon || playerBlueWon) {
    winnerInfoLabel.innerText = playerRedWon ? "Rot hat gewonnen" : "Blau hat gewonnen"
    document.getElementById("current-player-info").innerText = ""
    getBoard().removeEventListener("click", placePiece)
  }
}

function updateGame() {
  showBoard()
  getBoard().addEventListener("click", placePiece)
  updateCurrentPlayerInfo()
  handleWin()
}

async function loadState() {
  try {
    const result = await fetch(service)
    const loadedGameState = await result.json()
    state = loadedGameState
    updateGame()
  } catch (e) {
    console.log("This is my error: " + e)
    const infoText = document.getElementById("persist-game-info")
    infoText.innerText = "Something went wrong when trying to load the game from the server."
  }
}

async function saveState() {
  const infoText = document.getElementById("persist-game-info")
  try {
    const result = await fetch(service, {
      method: "PUT",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify(state)
    })
    if (result.ok) {
      infoText.innerText = "Game successfully saved to server."
    } else {
      infoText.innerText = "Something went wrong when trying to save the game to the server."
    }
  } catch (e) {
    infoText.innerText = "Something went wrong when trying to save the game to the server."
  }
}

function newGame() {
  state = getNewGameState()
  updateGame()
}

document.getElementById("load-game").addEventListener("click", loadState)
document.getElementById("save-game").addEventListener("click", saveState)
document.getElementById("new-game").addEventListener("click", newGame)
updateGame()
