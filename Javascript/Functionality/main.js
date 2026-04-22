/*
brief: main function
*/
function main() {
    const ctx = init_canvas('game', CANVAS_HEIGHT, CANVAS_WIDTH);
    const state = get_initial_state(0);
    const inputs = {};

    start_colecting_inputs(inputs);
    let previous_time = performance.now();

    /*
    brief: loop the instruction for each frame of the game
    param: int currentTime  
    */
    function loop(currentTime) {
        const dt = Math.min(currentTime - previous_time, MAX_DT);

        update(state, inputs, dt);
        render(ctx, state);
        requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
}