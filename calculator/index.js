const calculator = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    multiply: (a, b) => a * b,
    divide: (a, b) => a / b,
};

const display = document.querySelector('.display-result');
const numberButtons = document.querySelectorAll('.num-button');
const operationButtons = document.querySelectorAll('.operation');
const resetButton = document.querySelector('.reset-button');
const equalsButton = document.querySelector('.equals-button');
const dotButton = document.querySelector('.dot-button');
const deleteButton = document.querySelector('.delete-button');

let currentInput = '';

deleteButton.addEventListener('click', () => {
    if (currentInput.endsWith(' ')) {
        currentInput = currentInput.slice(0, -3);
    } else {
        currentInput = currentInput.slice(0, -1);
    }
    display.textContent = currentInput || '0';
});

numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        if (currentInput.endsWith(' 0')) return;
        currentInput += button.textContent;
        display.textContent = currentInput;
    });
});
operationButtons.forEach(button => {
    button.addEventListener('click', () => {
        if (currentInput === '' || currentInput.endsWith(' ')) return;
        if (currentInput.endsWith('.')) {
            currentInput = currentInput.slice(0, -1);
        }
        currentInput += ` ${button.textContent} `;
        display.textContent = currentInput;
    });
});
dotButton.addEventListener('click', () => {
    if (currentInput === '' || currentInput.endsWith(' ')) {
        currentInput += '0.';
    } else if (!currentInput.split(' ').pop().includes('.')) {
        currentInput += '.';
    }
    display.textContent = currentInput;
});
const evaluateExpression = (expression) => {
    const tokens = expression.split(' ');
    let result = parseFloat(tokens[0]);

    for (let i = 1; i < tokens.length; i += 2) {
        const operator = tokens[i];
        const nextNumber = parseFloat(tokens[i + 1]);

        switch (operator) {
            case '+':
                result = calculator.add(result, nextNumber);
                break;
            case '-':
                result = calculator.subtract(result, nextNumber);
                break;
            case '*':
                result = calculator.multiply(result, nextNumber);
                break;
            case '/':
                result = calculator.divide(result, nextNumber);
                break;
        }
    }
    return result;
};

equalsButton.addEventListener('click', () => {
    const result = evaluateExpression(currentInput);
    display.textContent = result;
    currentInput = result.toString();
});

resetButton.addEventListener('click', () => {
    currentInput = '';
    display.textContent = '0';
}); 