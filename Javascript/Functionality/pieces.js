/*
brief: main function
param: array of array grid
       shape(array of 0 and 1 with the shape of the piece)
       shape_x(the x of the piece)
       shape_y(the y of the piece)
return: bool (true if the piece can fit and false if not)
*/
function can_grid_fit_shape(grid, shape, shape_x, shape_y) {
    return shape.every((row, i) => {
        const grid_y = shape_y + i;

        return row.every((is_solid, j) => {
            if (!is_solid) {
                return true;
            }

            if (grid_y >= grid.length) {
                return false;
            }

            const grid_x = shape_x +j;
            if (grid_x < 0 || grid_x >= grid[0].length) {
                return false;
            }

            if (grid[grid_y][grid_x] == -1) {
                return true;
            } 
            else {
                return false;
            }
        });
    });
}

class Pieces {
    constructor(position_x, position_y, class_shape) {
        this.position_x = position_x;
        this.position_y = position_y;
        this.Shape = class_shape;
    }

    get_position_x() {
        return this.position_x;
    }

    get_position_y() {
        return this.position_y;
    }

    get_class_shape() {
        return this.Shape;
    }

    update_coordinate(new_x, new_y) {
        this.position_x = new_x;
        this.position_y = new_y;
    }

    down(state) {
        if (can_grid_fit_shape(state.grid, this.Shape.get_shape(), this.position_x, this.position_y + 1)) {
            this.position_y += 1;
            return true;
        }
        return false;
    }

    left(state) {
        if (can_grid_fit_shape(state.grid, this.Shape.get_shape(), this.position_x - 1, this.position_y)) {
            this.position_x -= 1;
            return true;
        }
        return false
    }

    right(state) {
        if (can_grid_fit_shape(state.grid, this.Shape.get_shape(), this.position_x + 1, this.position_y)) {
            this.position_x += 1;
            return true;
        }
        return false;
    }

    turn_left(state) {
        this.Shape.turn_left();
        if (!can_grid_fit_shape(state.grid, this.Shape.get_shape(), this.position_x, this.position_y)) {
            this.Shape.turn_right();
        }
    }

    turn_right(state) {
        this.Shape.turn_right();
        if (!can_grid_fit_shape(state.grid, this.Shape.get_shape(), this.position_x, this.position_y)) {
            this.Shape.turn_left();
        }
    }
}

class Shape{
    constructor(array_turned_shape, color) {
        this.array_shape = array_turned_shape;
        this.way = 0;
        this.shape = array_turned_shape[this.way];
        this.color = color;
    }

    get_color() {
        return this.color;
    }

    get_shape() {
        return this.shape;
    }

    turn_left() {
        if (this.way == 0){
            this.way = (this.array_shape.length - 1);
        } 
        else {
            this.way -= 1;
        }
        this.shape = this.array_shape[this.way];
    }

    turn_right() {
        if (this.way == (this.array_shape.length - 1)){
            this.way = 0;
        }
        else {
            this.way += 1;
        }
        this.shape = this.array_shape[this.way];
    }
}