let leftOperand = "";
let rightOperand = "";
let operator = "";
let displayText = "0";

document.addEventListener("keydown", event => {

    const key = event.key;

    if ("0" <= key && key <= "9" || key === ".") {
        handleNumberInput(key);
        event.preventDefault();
    } else if ("+-/*%p".includes(key)) {
        handleOperatorInput(key);
        event.preventDefault();
    } else if (key === "=" || key === "Enter") {
        operate();
        event.preventDefault();
    } else if (key === "Escape") {
        clearCalculator();
        event.preventDefault();
    }

    updateDisplay();
});

const displayTextInput = document.querySelector(".display-text");
displayTextInput.value = "0";

const buttons = document.querySelector(".buttons");
buttons.addEventListener("click", event => {
    const target = event.target;
    if (target.tagName !== "BUTTON") {
        return;
    }

    const textContent = target.textContent;

    if ("0" <= textContent && textContent <= "9" || textContent === ".") {
        handleNumberInput(textContent);
    } else if (target.classList.contains("operator")) {
        handleOperatorInput(textContent);
    } else if (target.id === "calculate") {
        operate();
    } else if (textContent === "C") {
        clearCalculator();
    }

    updateDisplay();
});

function updateDisplay() {
    displayTextInput.value = displayText;
    displayTextInput.scrollLeft = displayTextInput.scrollWidth;
}

function handleNumberInput(text) {
    if (operator == "") {
        leftOperand += text;
        displayText = leftOperand;
    } else {
        rightOperand += text;
        displayText = rightOperand;
    }
}

function handleOperatorInput(text) {
    if (leftOperand !== displayText && !rightOperand && !operator) {
        leftOperand = displayText;
    }

    if (text === "±" || text === "p") {
        if (operator) {
            if (rightOperand[0] === "-") {
                rightOperand = rightOperand.slice(1);
            } else {
                rightOperand = "-" + rightOperand;
            }
            displayText = rightOperand;
        } else {
            if (leftOperand[0] === "-") {
                leftOperand = leftOperand.slice(1);
            } else {
                leftOperand = "-" + leftOperand;
            }
            displayText = leftOperand;
        }
        return;
    }

    if (text === "%") {
        if (operator && rightOperand) {
            switch (operator) {
                case "+":
                case "-":
                    rightOperand = Math.round(Number.parseFloat(rightOperand) * Number.parseFloat(leftOperand)) / 100;
                    displayText = rightOperand;
                    break;
                case "*":
                case "/":
                    rightOperand = Number.parseFloat(rightOperand) / 100;
                    displayText = rightOperand;
                    break;
            }
        }
        return;
    }

    if (leftOperand && rightOperand) {
        operate();
        leftOperand = displayText;
        rightOperand = "";
    }

    if (rightOperand) {
        operate();
    }

    switch (text) {
        case "+":
            operator = "+";
            break;
        case "–":
        case "-":
            operator = "-";
            break;
        case "/":
            operator = "/";
            break;
        case "×":
        case "*":
            operator = "*";
            break;
    }
    selectOperation(text);
}

function selectOperation(operator) {
    const operations = document.querySelector(".operations").children;

    for (let el of operations) {
        if (el.textContent === operator) {
            el.classList.add("selected");
        } else {
            el.classList.remove("selected");
        }
    }
}

function clearCalculator() {
    leftOperand = "";
    rightOperand = "";
    operator = "";
    displayText = "0";
    selectOperation("");
}

function operate() {
    const a = Number.parseFloat(leftOperand);
    const b = Number.parseFloat(rightOperand);
    let result = 0;

    switch (operator) {
        case "+":
            result = add(a, b);
            break;
        case "-":
            result = subtract(a, b);
            break;
        case "*":
            result = multiply(a, b);
            break;
        case "/":
            result = divide(a, b);
            break;
    }

    displayText = String(result);
    operator = "";
    rightOperand = "";
    leftOperand = "";
    selectOperation("");
}

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}
