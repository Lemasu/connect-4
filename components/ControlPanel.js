export const ControlPanel = sjdon(({ undoLastTurnHandler, loadGameHandler, saveGameHandler, newGameHandler }) => (
  ["div",
    ["button", { className: "undo", onClick: undoLastTurnHandler }, "Undo"],
    ["button", { onClick: loadGameHandler}, "Laden"],
    ["button", { onClick: saveGameHandler}, "Speichern"],
    ["button", { onClick: newGameHandler}, "Neues Spiel"]]
))
