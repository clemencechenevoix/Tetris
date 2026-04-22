/*
brief: calcul if their is enough time beetween the two time the same action
param: str inputs(the action done)
       int dt(delta)
       int input_threshold(delay since the last same action)
return: bool (true when the action can be done and false when not)
*/
function handle_input_state(input, dt, input_threshold) {
    if (!input) {
        return false;
    }

    input.timer += dt;

    switch (input.state) {
        case INPUT_STATE_INITIAL:
            input.state = INPUT_STATE_CHARGING;
            return true

        case INPUT_STATE_CHARGING:
            const is_charged = input.timer >= input_threshold;

            if(is_charged) {
                input.state = INPUT_STATE_REPEATING;
                input.timer = 0;
            }
            return is_charged;

        case INPUT_STATE_REPEATING:
            const should_repeat = input.timer >= INPUT_REPEAT_INTERVAL;

            if (should_repeat) {
                input.timer = 0;
            }
            return should_repeat;
    }
}

/*
brief: listen for inputs
param: str inputs(the action done)
*/
function start_colecting_inputs(inputs) {
    /*
    brief: call the action linked to the input
    param: event(the action linked to the input_value)
           input_value(the value of the input)
    */
    function handle_key_event(event, input_value) {
        if (event.repeat) {
            return;
        }

        const inputType = KEY_TO_INPUT_TYPE[event.key];

        if (inputType) {
            inputs[inputType] = input_value;
        }
    }

    window.addEventListener('keydown', (event) => handle_key_event(event, {state: INPUT_STATE_INITIAL, timer: 0}));
    window.addEventListener('keyup', (event) => handle_key_event(event, undefined));
}