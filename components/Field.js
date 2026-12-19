import { playerBlue, playerRed } from "../helpers/constants.js"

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

export const Field = sjdon(({ type }) => {
  const field = generateFieldElement("field")
  appendPieceToField(field, type)
  return (field)
})
