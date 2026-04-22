/*
brief: attach the piece to the grid when it has landed
param: array of array grid
       Piece current_piece
*/
function attach_to_grid(grid, current_piece) {
    const color = current_piece.get_class_shape().get_color();
    const shape = current_piece.get_class_shape().get_shape();

    for (let i = 0; i < shape.length; i++) {
        for (let j = 0; j < shape[0].length; j++) {
            if (shape[i][j]) {
                grid[current_piece.get_position_y() + i][current_piece.get_position_x() + j] = color;
            }
        }
    }
}

/*
brief: clear the complete lines and make the other go down
param: array of array grid
return: int cleared_lines(the number of cleared lines)
*/
function clear_complete_lines(grid) {
    let cleared_lines = 0;

    for (let i = grid.length - 1; i >= 0; i--) {
        if (grid[i].every((cell) => cell !== BLOCK_EMPTY)) {
            cleared_lines++;
        } 
        else if (cleared_lines > 0) {
            grid[i + cleared_lines] =  [...grid[i]];
        }
    }

    for(let i = 0; i < cleared_lines; i++) {
        grid[i].fill(BLOCK_EMPTY);
    }

    return cleared_lines;
}

/*
brief: handle the different situation when a piece land
param: hash stat
*/
function handle_current_piece_landing(state) {
    attach_to_grid(state.grid, state.current_piece);
    const cleared_lines = clear_complete_lines(state.grid);
    state.score = state.score + 15 + 1000 * Math.floor(cleared_lines * 1,5);
    
    if (can_grid_fit_shape(state.grid, state.next_piece.get_class_shape().get_shape(), state.next_piece.get_position_x(), state.next_piece.get_position_y())) {
        state.current_piece = state.next_piece;
        state.next_piece = get_random_tetriominos();
    } 
    else {
        state.is_game_over = true;
    }
}

/*
brief: move the piece down
param: hash state 
return: bool (true if it has move down, false if not)
*/
function move_current_piece_down(state) {
    state.gravity.progress = 0;

    const didMove = state.current_piece.down(state);
    if(didMove == false) {
        handle_current_piece_landing(state);
        return false;
    }
    return true;
}

/*
brief: add the gravity to make the piece go down in time
param: hash state
*/
function update_gravity(state) {
    state.gravity.speed += GRAVITY_ACCELERATION[INDEX_GAME];
    state.gravity.progress += state.gravity.speed;

    if (state.gravity.progress >= GRAVITY_THRESHOLD) {
        move_current_piece_down(state);
    }
}

/*
brief: allow to hold a piece
param: hash state
*/
function handle_hold(state) {
    if (state.hold_piece == null) {
        state.current_piece.update_coordinate(Math.floor(GRID_COLS / 2 - Math.floor(state.current_piece.get_class_shape().get_shape().length / 2)), 0);
        state.hold_piece = state.current_piece;
        state.current_piece = state.next_piece;
        state.next_piece = get_random_tetriominos();
    } 
    else {
        state.current_piece.update_coordinate(Math.floor(GRID_COLS / 2 - Math.floor(state.current_piece.get_class_shape().get_shape().length / 2)), 0);
        const temp_Piece = state.current_piece;
        state.current_piece = state.hold_piece;
        state.hold_piece = temp_Piece;
    }
}

/*
brief: update the state of the current piece
param: hash state
       str inputs
       int dt(delta)
*/
function update_current_piece(state, inputs, dt) {
    const is_input_active_short = (inputType) => handle_input_state(inputs[inputType], dt, INPUT_REPEAT_THRESHOLD_SHORT);
    const is_input_active_long = (inputType) => handle_input_state(inputs[inputType], dt, INPUT_REPEAT_THRESHOLD_LONG);

    if(is_input_active_short('go_left')) {
        state.current_piece.left(state);
    }

    if(is_input_active_short('go_right')) {
        state.current_piece.right(state);
    }

    if(is_input_active_short('clockwise')) {
        state.current_piece.turn_right(state);
    }

    if(is_input_active_short('counter_clockwise')) {
        state.current_piece.turn_left(state);
    }

    if(is_input_active_short('soft_drop')) {
        move_current_piece_down(state);
    }

    if(is_input_active_long('hard_drop')) {
        while(move_current_piece_down(state));
    }

    if(is_input_active_long('hold')) {
        handle_hold(state);
    }
}

/*
brief: update the state of the piece
param: hash state
       str inputs
       int dt(delta)
*/
function update(state, inputs, dt) {
    const is_input_active_long = (inputType) => handle_input_state(inputs[inputType], dt, INPUT_REPEAT_THRESHOLD_LONG);

    if(state.is_game_over) {
        if(is_input_active_long('restart')) {
            Object.assign(state, get_initial_state(state.high_score));
        }
    }
    else if(is_input_active_long('pause')) {
        if(state.pause == true) {
            state.pause = false;
        }
        else {
            state.pause = true;
        }
    }
    else if(state.pause == true) {
        state.pause = true;
    }
    else if(is_input_active_long('restart')) {
        Object.assign(state, get_initial_state(state.high_score));
    }
    else {
        update_current_piece(state, inputs, dt);
        update_gravity(state);
    }
}