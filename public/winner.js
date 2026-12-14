const consecutiveFieldsNeededForWin = 4

function validateIsMatrix(matrix, errorMessage) {
  if (!Array.isArray(matrix)) {
    throw new Error(errorMessage)
  }
  /*
    If columnLength is undefined, further checks are not executed, because a matrix with no rows an columns is
    permitted.
  */
  const columnLength = matrix[0]?.length
  for (const row of matrix) {
    if (!Array.isArray(row) || row.length !== columnLength) {
      throw new Error(errorMessage)
    }
  }
}

function getMatrixSize(matrix) {
  return {
    rows: matrix.length,
    columns: matrix[0]?.length ? matrix[0].length : 0
  }
}

function checkLine(piece, board, row, column, calculateNextField) {
  const boardSize = getMatrixSize(board)
  let consecutiveFields = 0
  let field = { row, column }
  const hasWon = () => consecutiveFields === consecutiveFieldsNeededForWin
  const fieldIsOnBoard = () => {
    const rowInRange = field.row >= 0 && field.row < boardSize.rows
    const columnInRange = field.column >= 0 && field.column < boardSize.columns
    return rowInRange && columnInRange
  }
  const pieceIsOnField = () => board[field.row][field.column] === piece
  while (!hasWon() && fieldIsOnBoard() && pieceIsOnField()) {
    consecutiveFields++
    field = calculateNextField(field)
  }
  return hasWon()
}

const checkRow = (piece, board, row, column) => {
  const calculateNextField = (field) => {
    const nextRow = field.row
    const nextColumn = field.column + 1
    return { row: nextRow, column: nextColumn }
  }
  return checkLine(piece, board, row, column, calculateNextField)
}

const checkColumn = (piece, board, row, column) => {
  const calculateNextField = (field) => {
    const nextRow = field.row + 1
    const nextColumn = field.column
    return { row: nextRow, column: nextColumn }
  }
  return checkLine(piece, board, row, column, calculateNextField)
}

const checkDiagonalUpperLeftToLowerRight = (piece, board, row, column) => {
  const calculateNextField = (field) => {
    const nextRow = field.row + 1
    const nextColumn = field.column + 1
    return { row: nextRow, column: nextColumn }
  }
  return checkLine(piece, board, row, column, calculateNextField)
}

const checkDiagonalUpperRightToLowerLeft = (piece, board, row, column) => {
  const calculateNextField = (field) => {
    const nextRow = field.row + 1
    const nextColumn = field.column - 1
    return { row: nextRow, column: nextColumn }
  }
  return checkLine(piece, board, row, column, calculateNextField)
}

const connect4Winner = (el, board) => {
  validateIsMatrix(board, "The board must be a matrix (Actual array containing arrays representing the rows. Each row must have the same number of columns).")
  const boardSize = getMatrixSize(board)
  let isWinner = false
  let row = 0
  while (!isWinner && row < boardSize.rows) {
    let column = 0
    while (!isWinner && column < boardSize.columns) {
      const rowWin = checkRow(el, board, row, column)
      const columnWin = checkColumn(el, board, row, column)
      const diagonalUpperLeftToLowerRightWin = checkDiagonalUpperLeftToLowerRight(el, board, row, column)
      const diagonalUpperRightToLowerLeft = checkDiagonalUpperRightToLowerLeft(el, board, row, column)
      isWinner = rowWin || columnWin || diagonalUpperLeftToLowerRightWin || diagonalUpperRightToLowerLeft
      column++
    }
    row++
  }
  return isWinner
};

export { connect4Winner };