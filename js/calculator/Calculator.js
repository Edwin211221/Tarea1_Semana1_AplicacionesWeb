export class Calculator {

    constructor() {

        this.operations = {};
    }

    registerOperation(symbol, operation) {

        this.operations[symbol] = operation;
    }

    calculate(symbol, a, b) {

        const operation = this.operations[symbol];

        if (!operation) {
            throw new Error("Operación no encontrada");
        }

        return operation.execute(a, b);
    }

}