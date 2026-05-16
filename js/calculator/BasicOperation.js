import { Operation } from "./Operation.js";

export class AddOperation extends Operation {

    execute(a, b) {
        return a + b;
    }

}

export class SubtractOperation extends Operation {

    execute(a, b) {
        return a - b;
    }

}

export class MultiplyOperation extends Operation {

    execute(a, b) {
        return a * b;
    }

}

export class DivideOperation extends Operation {

    execute(a, b) {

        if (b === 0) {
            return "Error";
        }

        return a / b;
    }

}