export const ControlPanel = sjdon(({ loadGameHandler, saveGameHandler, newGameHandler }) => (
  ["div",
    ["button", { onClick: loadGameHandler}, "Laden"],
    ["button", { onClick: saveGameHandler}, "Speichern"],
    ["button", { onClick: newGameHandler}, "Neues Spiel"]]
))
