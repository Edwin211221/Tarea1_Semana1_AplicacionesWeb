import { Calculator } from "./calculator/Calculator.js";

import {
    AddOperation,
    SubtractOperation,
    MultiplyOperation,
    DivideOperation

} from "./calculator/BasicOperation.js";

import { Display } from "./calculator/Display.js";

const calculator = new Calculator();

calculator.registerOperation("+", new AddOperation());
calculator.registerOperation("-", new SubtractOperation());
calculator.registerOperation("×", new MultiplyOperation());
calculator.registerOperation("÷", new DivideOperation());

const display = new Display(
    document.getElementById("display")
);

let firstNumber = "";
let secondNumber = "";
let currentOperation = null;

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.textContent;

        if (!isNaN(value) || value === ".") {

            if (currentOperation === null) {

                firstNumber += value;
                display.update(firstNumber);

            } else {

                secondNumber += value;
                display.update(secondNumber);
            }
        }

        else if (
            value === "+" ||
            value === "-" ||
            value === "×" ||
            value === "÷"
        ) {

            currentOperation = value;
        }

        else if (value === "=") {

            const result = calculator.calculate(
                currentOperation,
                parseFloat(firstNumber),
                parseFloat(secondNumber)
            );

            display.update(result);

            firstNumber = result.toString();
            secondNumber = "";
            currentOperation = null;
        }

        else if (value === "C") {

            firstNumber = "";
            secondNumber = "";
            currentOperation = null;

            display.update("0");
        }

        else if (value === "←") {

            if (currentOperation === null) {

                firstNumber = firstNumber.slice(0, -1);

                display.update(firstNumber || "0");

            } else {

                secondNumber = secondNumber.slice(0, -1);

                display.update(secondNumber || "0");
            }
        }

    });

});