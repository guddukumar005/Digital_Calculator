const output = document.getElementById("output");
const history = document.getElementById("history");
const buttons = document.querySelectorAll(".btn");

let currentInput = "0";
let previousInput = "";
let operator = "";
let shouldResetScreen = false;


function updateDisplay() {

    output.textContent = currentInput;

    history.textContent =
        previousInput + " " + operator;

    autoScale();

}

function autoScale() {

    output.classList.remove(
        "small",
        "smaller",
        "tiny"
    );

    const len = currentInput.length;

    if (len > 9)
        output.classList.add("small");

    if (len > 13)
        output.classList.add("smaller");

    if (len > 17)
        output.classList.add("tiny");

}

function clearCalculator() {

    currentInput = "0";
    previousInput = "";
    operator = "";
    shouldResetScreen = false;

    updateDisplay();

}

function appendNumber(number) {

    if (shouldResetScreen) {

        currentInput = "";
        shouldResetScreen = false;

    }

    if (
        currentInput === "0" &&
        number !== "."
    ) {

        currentInput = number;

    } else {

        currentInput += number;

    }

    animateDisplay();
    updateDisplay();

}

function appendDecimal() {

    if (shouldResetScreen) {

        currentInput = "0";

        shouldResetScreen = false;

    }

    if (
        currentInput.includes(".")
    )
        return;

    currentInput += ".";

    animateDisplay();

    updateDisplay();

}

function chooseOperator(op) {

    if (
        operator !== "" &&
        !shouldResetScreen
    ) {

        calculate();

    }

    previousInput = currentInput;
    operator = op;
    shouldResetScreen = true;

    updateDisplay();

}

function toggleSign() {

    if (
        currentInput === "0"
    )
        return;

    if (
        currentInput.startsWith("-")
    ) {

        currentInput =
            currentInput.substring(1);

    } else {

        currentInput =
            "-" + currentInput;

    }

    updateDisplay();

}

function percentage() {

    currentInput =
        String(
            parseFloat(currentInput) / 100
        );

    updateDisplay();

}

function backspace() {

    if (
        shouldResetScreen
    )
        return;

    currentInput =
        currentInput.slice(0, -1);

    if (
        currentInput === "" ||
        currentInput === "-"
    ) {

        currentInput = "0";

    }

    updateDisplay();

}

function animateDisplay() {

    output.classList.remove("fade");

    void output.offsetWidth;

    output.classList.add("fade");

}

updateDisplay();

function calculate() {

    if (operator === "" || shouldResetScreen) return;

    let prev = parseFloat(previousInput);
    let current = parseFloat(currentInput);

    let result;

    switch (operator) {

        case "+":
            result = prev + current;
            break;

        case "-":
            result = prev - current;
            break;

        case "*":
            result = prev * current;
            break;

        case "/":

            if (current === 0) {

                showError("Error");

                return;

            }

            result = prev / current;
            break;

        default:
            return;

    }

    // Remove floating point precision issues
    result = Number(result.toFixed(10));

    history.textContent = `${previousInput} ${operator} ${currentInput} =`;
    

    currentInput = result.toString();

    operator = "";
    previousInput = "";
    shouldResetScreen = true;

    animateDisplay();
    updateDisplay();

}

function showError(message) {

    currentInput = message;

    output.classList.add("error");

    previousInput = "";
    operator = "";

    shouldResetScreen = true;

    updateDisplay();

    setTimeout(() => {

        output.classList.remove("error");

    }, 500);

}

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;
        const action = button.dataset.action;

        if (value >= "0" && value <= "9") {

            appendNumber(value);

            return;

        }

        if (value === ".") {

            appendDecimal();

            return;

        }

        if (
            value === "+" ||
            value === "-" ||
            value === "*" ||
            value === "/"
        ) {

            chooseOperator(value);

            return;

        }

        switch (action) {

            case "calculate":
                calculate();
                break;

            case "clear":
                clearCalculator();
                break;

            case "delete":
                backspace();
                break;

            case "plusminus":
                toggleSign();
                break;

        }

        if (value === "%") {

            percentage();

        }

    });

});

document.addEventListener("keydown", (event) => {

    const key = event.key;

    if (!isNaN(key) && key !== " ") {
        appendNumber(key);
    }

    else if (key === ".") {
        appendDecimal();
    }

    else if (["+", "-", "*", "/"].includes(key)) {
        chooseOperator(key);
    }

    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    }

    else if (key === "Backspace") {
        event.preventDefault();
        backspace();
    }

    else if (key === "Escape") {
        clearCalculator();
    }

    else if (key === "%") {
        percentage();
    }

});

// Button Click Animation
buttons.forEach(button => {

    button.addEventListener("mousedown", () => {
        button.style.transform = "scale(0.95)";
    });

    button.addEventListener("mouseup", () => {
        button.style.transform = "";
    });

    button.addEventListener("mouseleave", () => {
        button.style.transform = "";
    });

});

// Initialize
clearCalculator();

console.log("Modern Calculator Loaded Successfully");