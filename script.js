
const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "0";
let previousInput = null;
let operator = null;
let shouldReset = false;

function updateDisplay() {
    display.value = currentInput;
}

function calculate() {
    const a = Number(previousInput);
    const b = Number(currentInput);
    let result;

    switch (operator) {
        case "+":
            result = a + b;
            break;
        case "-":
            result = a - b;
            break;
        case "*":
            result = a * b;
            break;
        case "/":
            if (b === 0) {
                currentInput = "Error";
                previousInput = null;
                operator = null;
                shouldReset = true;
                updateDisplay();
                return;
            }
            result = a / b;
            break;
        default:
            return;
    }

    currentInput = String(Number(result.toPrecision(12)));
    previousInput = null;
    operator = null;
    shouldReset = true;
    updateDisplay();
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;
        const action = button.dataset.action;

        if (action === "clear") {
            currentInput = "0";
            previousInput = null;
            operator = null;
            shouldReset = false;
        }

        else if (action === "delete") {
            if (shouldReset || currentInput === "Error") {
                currentInput = "0";
                shouldReset = false;
            } else {
                currentInput = currentInput.slice(0, -1) || "0";
            }
        }

        else if (action === "calculate") {
            if (operator !== null && !shouldReset) {
                calculate();
            }
        }

        else if (["+", "-", "*", "/"].includes(value)) {
            if (currentInput === "Error") return;

            if (operator !== null && !shouldReset) {
                calculate();
            }

            previousInput = currentInput;
            operator = value;
            shouldReset = true;
        }

        else if (value === "%") {
            if (currentInput !== "Error") {
                currentInput = String(Number(currentInput) / 100);
            }
            shouldReset = true;
        }

        else if (value === ".") {
            if (currentInput === "Error") {
                currentInput = "0";
            }

            if (shouldReset) {
                currentInput = "0";
                shouldReset = false;
            }

            if (!currentInput.includes(".")) {
                currentInput += ".";
            }
        }

        else if (value !== undefined) {
            if (currentInput === "Error" || shouldReset) {
                currentInput = value;
                shouldReset = false;
            } else {
                currentInput =
                    currentInput === "0" ? value : currentInput + value;
            }
        }

        updateDisplay();
    });
});

updateDisplay();
