let display = document.getElementById('display');
let currentInput = '';

function appendNumber(num) {
  currentInput += num;
  display.value = currentInput;
}

function appendOperator(op) {
  currentInput += op;
  display.value = currentInput;
}

function clearDisplay() {
  currentInput = '';
  display.value = '';
}

function calculate() {
  // Faulty results
  const faultyResults = {
    '7*9': '77',  
    '12+23': '34', 
    '5+5': '11'    
  };

  // Remove spaces
  let expression = currentInput.replace(/\s/g, '');

  if (faultyResults[expression]) {
    display.value = faultyResults[expression];
  } else {
    try {
      display.value = eval(expression);
    } catch {
      display.value = 'Error';
    }
  }
  currentInput = '';
}
