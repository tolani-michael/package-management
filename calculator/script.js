let display = document.getElementById('display');
let currentExpression = '';

function appendNumber(num) {
    currentExpression += num;
    updateDisplay();
}

function appendOperator(operator) {
    const lastChar = currentExpression.slice(-1);
    
    // Prevent multiple operators in a row
    if (['+', '-', '*', '/', '%'].includes(lastChar)) {
        currentExpression = currentExpression.slice(0, -1) + operator;
    } else {
        currentExpression += operator;
    }
    updateDisplay();
}

function clearDisplay() {
    currentExpression = '';
    updateDisplay();
}

function deleteLast() {
    currentExpression = currentExpression.slice(0, -1);
    updateDisplay();
}

function calculate() {
    try {
        // Replace % with /100 for calculation
        let expression = currentExpression.replace(/%/g, '/100');
        
        // Evaluate the expression safely
        let result = eval(expression);
        
        // Handle division by zero or invalid results
        if (!isFinite(result) || isNaN(result)) {
            display.value = 'Error';
            currentExpression = '';
        } else {
            // Round to avoid floating point precision issues
            result = Math.round(result * 1000000000) / 1000000000;
            display.value = result;
            currentExpression = result.toString();
        }
    } catch (error) {
        display.value = 'Error';
        currentExpression = '';
    }
}

function updateDisplay() {
    display.value = currentExpression || '0';
}

// Add keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (key >= '0' && key <= '9') {
        appendNumber(key);
    } else if (key === '.') {
        appendNumber('.');
    } else if (['+', '-', '*', '/'].includes(key)) {
        appendOperator(key);
    } else if (key === '%') {
        appendOperator('%');
    } else if (key === 'Enter' || key === '=') {
        calculate();
    } else if (key === 'Backspace') {
        deleteLast();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearDisplay();
    }
});
