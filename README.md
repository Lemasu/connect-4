# Vier gewinnt (Connect 4)

This is the documentation for the mini project of the "Web Development" module.

## Links

* Game: [https://lemasu.github.io/connect-4/connect4.html](https://lemasu.github.io/connect-4/connect4.html)
* Repository: [https://github.com/Lemasu/connect-4](https://github.com/Lemasu/connect-4)

## Team Members

* Alex Schaub

## Features

![screenshot of game](docs/connect4.png)

* Play the game Connect 4
* You can start a new game by clicking "Neues Spiel"
* Save and load the game from local storage
  * All turns also get saved. So it is possible to use the undo feature with loaded games.
* Undo any number of turns back the the start of the game.
  * This is also possible, if the game has ended.
* A text below the board tells the players which player is at turn.

## Repository Structure

* root
  * components
  * helpers
  * lib
  * spikes

The folder roots contains the entry point of the application ([connect4.html](https://github.com/Lemasu/connect-4/blob/main/connect4.html))

The folder components contains the components of the application.

The folder helpers contains helper files for the application.

The folder lib contains libraries used by the application.

The folder spikes contains spikes for the rendering of the board from the first lab of this module.

## Implementation

The following components were used:
* App: Contains the logic of the program (is in the file [connect4.js](https://github.com/Lemasu/connect-4/blob/main/connect4.js))
* Board: The board of the game. Contains the fields.
* ControlPanel: Contains button used to control the game.
* Field: Represents one field. Can contain a piece (red or blue).
* PlayerInfo: Displays the winner. Otherwise displays the player who is at turn.

The implementation currently does not use `useState`. But `App` contains the main logic and event handlers. Other components get their data and event handlers from `App`. The game state is stored in `App`.

Helper functions or data reside in the same file as its component, but outside the component function.

Here is a diagram which show which components uses which components:

![diagram of components](docs/components.png)
