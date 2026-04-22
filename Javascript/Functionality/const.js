// array with all the different information de create all the pieces
const ALL_PIECES = [
    // --
    [[[[1,1,1,1],[0,0,0,0],[0,0,0,0],[0,0,0,0]], [[0,1,0,0],[0,1,0,0],[0,1,0,0],[0,1,0,0]]], '#4D8CA1'],
    // L
    [[[[1,0,0],[1,0,0],[1,1,0]], [[0,0,1],[1,1,1],[0,0,0]], [[1,1,0],[0,1,0],[0,1,0]], [[1,1,1],[1,0,0],[0,0,0]]], '#a16d4d'],
    // J
    [[[[0,1,0],[0,1,0],[1,1,0]], [[1,0,0],[1,1,1],[0,0,0]], [[0,1,1],[0,1,0],[0,1,0]], [[0,0,0],[1,1,1],[0,0,1]]], '#4D62A1'],
    // T
    [[[[1,1,1],[0,1,0],[0,0,0]], [[0,1,0],[1,1,0],[0,1,0]], [[0,1,0],[1,1,1],[0,0,0]], [[0,1,0],[0,1,1],[0,1,0]]], '#8d4da1'],
    // Z
    [[[[1,1,0],[0,1,1],[0,0,0]], [[0,0,1],[0,1,1],[0,1,0]]], '#a14d4d'],
    // S
    [[[[0,1,1],[1,1,0],[0,0,0]], [[0,1,0],[0,1,1],[0,0,1]]], '#4DA18C'],
    // O
    [[[[1,1],[1,1]]], '#A18C4D']
]

// color
const COLOR_SIDEBAR_BORDER = '#7E1F86';
const COLOR_EMPTY_BLOCK = '#9D79BC';
const COLOR_GAME_OVER_OVERLAY = '#A14DA0';
const COLOR_FONTS = '#000000';

const BLOCK_BACKGROUND = '#7E1F86';

const SIDEBAR_BACKGROUND = '#A14DA0';
const NEXT_BLOCK_BACKGROUND = '#9D79BC';

// for the gravity
const GRAVITY_SPEED = [1, 1, 0];                   //the gravity speed value for each of the gamemode
const GRAVITY_ACCELERATION = [0.00005, 0.0002, 0]; //the gravity value acceleration for each of the gamemode
const GRAVITY_THRESHOLD = 40;                      // After reaching this progress, the pieces move down

// for the grid
const BLOCK_SIZE = 25;

const GRID_COLS = 10;
const GRID_ROWS = 20;

const SIDEBAR_BORDER = 20;
const SIDE_WIDTH_BLOCKS = 6;

const GRID_WIDTH = GRID_COLS * BLOCK_SIZE;
const GRID_HEIGHT = GRID_ROWS * BLOCK_SIZE;

const SIDEBAR_WIDTH = SIDE_WIDTH_BLOCKS * BLOCK_SIZE;
const SIDEBAR_CONTENT_X = GRID_WIDTH + SIDEBAR_BORDER + BLOCK_SIZE;
const SIDEBAR_CONTENT_Y = BLOCK_SIZE;

const CANVAS_WIDTH = GRID_WIDTH + SIDEBAR_BORDER + SIDEBAR_WIDTH;
const CANVAS_HEIGHT = GRID_HEIGHT;

const BLOCK_EMPTY = -1;

// for the inputs
const KEY_TO_INPUT_TYPE = {
    ArrowLeft: 'go_left',
    ArrowRight: 'go_right',
    ArrowUp: 'clockwise',
    ArrowDown: 'soft_drop',
    
    ' ': 'hard_drop',

    x: 'clockwise',
    X: 'clockwise',
    Shift: 'hold',
    c: 'hold',
    C: 'hold',
    z: 'counter_clockwise',
    Z: 'counter_clockwise',
    Escape: 'pause',
    r: 'restart',
    R: 'restart',

    0: 'hold',
    1: 'clockwise',
    2: 'soft_drop',
    3: 'counter_clockwise',
    4: 'go_left',
    5: 'clockwise',
    6: 'go_right',
    7: 'counter_clockwise',
    8: 'hard_drop',
    9: 'clockwise'
}

const INPUT_STATE_INITIAL = 0;
const INPUT_STATE_CHARGING = 1;
const INPUT_STATE_REPEATING = 1;
const INPUT_REPEAT_INTERVAL = 1;

const INPUT_REPEAT_THRESHOLD_SHORT = 1000;
const INPUT_REPEAT_THRESHOLD_LONG = 2000;
const MAX_DT = 100;