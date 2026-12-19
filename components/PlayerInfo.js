import { noPiece, playerRed } from "../helpers/constants.js"

export const PlayerInfo = sjdon(({ currentPlayer, winner }) => {
  const getPlayerName = (color) => color === playerRed ? "Rot" : "Blau"
  let infoText = "Spieler " + getPlayerName(currentPlayer) + " ist am Zug."
  if (winner !== noPiece) {
    infoText = getPlayerName(winner) + " hat gewonnen"
  }
  return (
    ["div", ["p", infoText]]
  )
})
