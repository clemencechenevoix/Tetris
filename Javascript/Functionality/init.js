/*
brief: initialisation of the html canvas
param: str name (value of the id of the canvas)
return: ctx of the canvas
*/
function init_canvas(name, canvas_height, canvas_width) {
    const canvas = document.getElementById(name);
    canvas.width = canvas_width;
    canvas.height = canvas_height;
    canvas.style.visibility = 'visible';

    return canvas.getContext('2d');
}

/*
brief: create an empty grid
return: array of array (the grid)
*/
function make_empty_grid() {
    return Array.from({ length: GRID_ROWS }, ()=>
        Array(GRID_COLS).fill(BLOCK_EMPTY)
    );
}

/*
brief: generate a random number in the range [0, n]
param: int n (the maximum number)
return: int (random number)
*/
function get_random_index(n) {
    return Math.floor(Math.random() * n);
}

/*
brief: create a random tetriominos
return: Pieces (the random tetriominos)
*/
function get_random_tetriominos() {
    const info_tetriomino = ALL_PIECES[get_random_index(ALL_PIECES.length)];
    return new Pieces(Math.floor(GRID_COLS / 2 - Math.floor(info_tetriomino[0][0].length / 2)), 0, new Shape(info_tetriomino[0], info_tetriomino[1]));
}

/*
brief: initialisation of the state of the game
param: int hight_score (current hight score)
return: hash (the state of the game)
*/
function get_initial_state(hight_score) {
    return {
        is_game_over: false,
        pause: false,
        high_score: hight_score,
        score: 0,
        gravity: {
            progress: 0,
            speed: GRAVITY_SPEED[INDEX_GAME],
        },
        current_piece: get_random_tetriominos(),
        next_piece: get_random_tetriominos(),
        hold_piece: null,
        grid: make_empty_grid()
    };
}