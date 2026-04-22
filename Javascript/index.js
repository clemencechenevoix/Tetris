const BLOCK_SIZE_INDEX = 35;
const GRID_COLS_INDEX= 3;
const GRID_ROWS_INDEX = 3;

const CANVAS_WIDTH_INDEX = GRID_COLS_INDEX * BLOCK_SIZE_INDEX;
const CANVAS_HEIGHT_INDEX = GRID_ROWS_INDEX * BLOCK_SIZE_INDEX;

const ID = ["canva1", "canva2", "canva3", "canva4", "canva5", "canva6"];

/*
brief: main function
*/
function main() {
    let index = 0;
    while (index < 6) {
        let ctx = init_canvas(ID[index], CANVAS_HEIGHT_INDEX, CANVAS_WIDTH_INDEX);
        draw_shape(ctx, ALL_PIECES[index + 1][0][0], ALL_PIECES[index + 1][1], 0, 0, BLOCK_SIZE_INDEX);
        index += 1;
    }
}

main();