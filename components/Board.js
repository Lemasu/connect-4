import { Field } from "./Field.js"

export const Board = sjdon(({ board, placePieceHandler }) => {
  let flatBoard = [].concat(...board)
  let fields = flatBoard.map((type) => [Field, { type }])
  return (
    ["div", { className: "board", onClick: placePieceHandler }, ...fields]
  )
})
