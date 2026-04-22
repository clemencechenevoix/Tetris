/*
brief: draw a block
param: ctx
       int color (color of the block to draw)
return:
*/
function draw_block(ctx, color, x, y, block_size) {
    ctx.fillStyle = color;
    ctx.fillRect(x + 1, y + 1, block_size - 1, block_size - 1);
}

/*
brief: draw a shape
param: ctx
       Piece Piece(the piece to draw)
       int x (the x where to draw the piece)
       int y (the y where to draw the piece)
*/
function draw_shape(ctx, shape, color, x, y, block_size) {
    for(let i = 0; i < shape.length; i++) {
        for(let j = 0; j < shape[0].length; j++) {
            if(shape[i][j] == 1) {
                draw_block(ctx, color, x + j * block_size, y + i * block_size, block_size);
            }
        }
    }
}

/*
brief: draw the background of the game
param: ctx
       hash state (the state of the game)
*/
function draw_background(ctx, state) {
    ctx.fillStyle = BLOCK_BACKGROUND;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    const { grid, current_piece} = state;

    for(let i = 0; i < grid.length; i++) {
        for (let j = 0; j < grid[0].length; j++) {
            const color_id = [grid[i][j], current_piece.get_class_shape().get_color(), grid[i][j]];
            const color = color_id[0] === BLOCK_EMPTY ? COLOR_EMPTY_BLOCK : color_id[INDEX_GAME];
            draw_block(ctx, color, j * BLOCK_SIZE, i * BLOCK_SIZE, BLOCK_SIZE);
        }
    }

    ctx.fillStyle = SIDEBAR_BACKGROUND;
    ctx.fillRect(SIDEBAR_CONTENT_X - BLOCK_SIZE, 0, SIDEBAR_CONTENT_X, SIDEBAR_CONTENT_Y + BLOCK_SIZE * 20);

    ctx.fillStyle = NEXT_BLOCK_BACKGROUND;
    ctx.fillRect(SIDEBAR_CONTENT_X - BLOCK_SIZE, 0, SIDEBAR_CONTENT_X, SIDEBAR_CONTENT_Y + BLOCK_SIZE * 3);
    ctx.fillRect(SIDEBAR_CONTENT_X - BLOCK_SIZE, SIDEBAR_CONTENT_Y + BLOCK_SIZE * 15, SIDEBAR_CONTENT_X, SIDEBAR_CONTENT_Y + BLOCK_SIZE * 19);

    ctx.fillStyle = COLOR_SIDEBAR_BORDER;
    ctx.fillRect(GRID_WIDTH, 0, SIDEBAR_BORDER, CANVAS_HEIGHT);
    ctx.fillRect(SIDEBAR_CONTENT_X - BLOCK_SIZE, SIDEBAR_CONTENT_Y + BLOCK_SIZE * 3, SIDEBAR_CONTENT_X, SIDEBAR_CONTENT_Y);
    ctx.fillRect(SIDEBAR_CONTENT_X - BLOCK_SIZE, SIDEBAR_CONTENT_Y + BLOCK_SIZE * 14, SIDEBAR_CONTENT_X, SIDEBAR_CONTENT_Y);
}

/*
brief: write the text of the game
param: ctx
       hash state (the state of the game)
*/
function draw_text(ctx, state) {
    ctx.font = "bold 32 px monospace";
    ctx.fillStyle = COLOR_FONTS;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';

    if (state.score >= state.high_score){
        state.high_score = state.score;
    }

    const score = `${state.score}`.padStart(7, '0');
    const high_score = `${state.high_score}`.padStart(7, '0');

    ctx.fillText('Next piece:',  SIDEBAR_CONTENT_X, SIDEBAR_CONTENT_Y - BLOCK_SIZE)
    ctx.fillText('High score:', SIDEBAR_CONTENT_X, SIDEBAR_CONTENT_Y + BLOCK_SIZE * 5);
    ctx.fillText(high_score, SIDEBAR_CONTENT_X, SIDEBAR_CONTENT_Y + BLOCK_SIZE * 6);
    ctx.fillText('Score:', SIDEBAR_CONTENT_X, SIDEBAR_CONTENT_Y + BLOCK_SIZE * 9);
    ctx.fillText(score, SIDEBAR_CONTENT_X, SIDEBAR_CONTENT_Y + BLOCK_SIZE * 10);
    ctx.fillText('Hold piece:',  SIDEBAR_CONTENT_X, SIDEBAR_CONTENT_Y + BLOCK_SIZE * 15);
}

/*
brief: draw the game over screen of the game
param: ctx
*/
function draw_game_over(ctx) {
    ctx.fillStyle = COLOR_GAME_OVER_OVERLAY;
    ctx.fillRect(0, 0, GRID_WIDTH, GRID_HEIGHT);

    ctx.fillStyle = COLOR_FONTS;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Game over !', GRID_WIDTH / 2, GRID_HEIGHT / 2);
}

/*
brief: draw the pause screen of the game
param: ctx
*/
function draw_pause(ctx) {
    ctx.fillStyle = COLOR_EMPTY_BLOCK;
    ctx.fillRect(0, 0, GRID_WIDTH, GRID_HEIGHT);

    ctx.fillStyle = COLOR_FONTS;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('The game is paused', GRID_WIDTH / 2, GRID_HEIGHT / 2 - 1 * BLOCK_SIZE);
    ctx.fillText('press \"ESC\" to continue', GRID_WIDTH / 2, GRID_HEIGHT / 2 + 1 * BLOCK_SIZE);
}

/*
brief: do the printing of the game
param: param: ctx
       hash state (the state of the game)
*/
function render(ctx, state) {
    const {current_piece, next_piece} = state;
    draw_background(ctx, state);
    draw_text(ctx, state);

    draw_shape(ctx, current_piece.get_class_shape().get_shape(), current_piece.get_class_shape().get_color(), current_piece.get_position_x() * BLOCK_SIZE, current_piece.get_position_y() * BLOCK_SIZE, BLOCK_SIZE);
    draw_shape(ctx, next_piece.get_class_shape().get_shape(), next_piece.get_class_shape().get_color(), SIDEBAR_CONTENT_X + BLOCK_SIZE * 2 - (Math.floor(next_piece.get_class_shape().get_shape()[0].length / 2) * BLOCK_SIZE), BLOCK_SIZE, BLOCK_SIZE);

    if (state.hold_piece != null) {
        draw_shape(ctx, state.hold_piece.get_class_shape().get_shape(), state.hold_piece.get_class_shape().get_color(), SIDEBAR_CONTENT_X + BLOCK_SIZE * 2 - (Math.floor(state.hold_piece.get_class_shape().get_shape()[0].length / 2) * BLOCK_SIZE), BLOCK_SIZE * 17, BLOCK_SIZE);
    }

    if (state.is_game_over == 1) {
        draw_game_over(ctx); 
    }

    if (state.pause == 1) {
        draw_pause(ctx); 
    }
}