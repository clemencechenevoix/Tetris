# Welcome to My Tetris
***

## Task
We were charged to recreate the game Tetris in html, css and js using the method "canvas"

## Description
I create pages in html, one for the menu and one for the game. On the page for the game I implemented a canva

I did split the program in four step:
- the initialisation:
We get the context of the canva from the HTML file with the id 'game' then we declare an empty grid and the initial state of the game

The next three steps will be repeated each frame of the game
- the inputs:
We listen the inputs entered by the user and call the corresponding actions

- the update:
We will update the state of the game and execute the action called by the inputs. Next we attach the piece to the grid and clear the completed lines.

- the render:
We will print all the game design: the background, the pieces, the texts, the scores...

In the game their is functionality like the possibility to hold a piece or pause the game or restart the game.

When no piece can no longuer fit on the grid, the game is over. When you restart your game your highscore will still be there and can beat it again and again.

I add two additional mode to my tetris : a rainbow one with piece changing to the color of the current piece and a no gravity mode where the gravity is disabled.

## Installation
First you need to have the differents files of the project.
Next open the folder HTML and right click on the file named index.html, then open it with your broswer.

## Usage
When you open the project with your browser you will find the menue of the game.
There you have tow choices:
Go to see the differents controles or go play to the game.

In the page controle, there will be all the controles of the game that I will sumerize here:

Go left	: 4, ArrowLeft
Go right :	6, ArrowRight
Turn clockwise : 1, 5, 9, X, x, ArrowUp
Turn counterclockwise : 3, 7, Z, z
Soft drop : 2, ArrowDown
Hard drop : 8, space
Hold a piece : 0, Shift, C, c
Pause the game : ESC
Restart the game : R, r
    
If you choose to play to the game, the game Tetris will be displayed.
In Tetris the goal is to make lines with the pieces your are given in order to make points.
When a line is cleared it disappear.

Try to do your best score. (each piece placed give 15 points and one line give 1000 points)

If you restart your game without refreshing the page your highscore will be saved, so you can try to beat it.

### The Core Team
Clemence Chenevoix