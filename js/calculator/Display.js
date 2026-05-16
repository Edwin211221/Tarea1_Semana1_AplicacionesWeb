export class Display {

    constructor(displayElement) {

        this.displayElement = displayElement;
    }

    update(value) {

        this.displayElement.textContent = value;
    }

}