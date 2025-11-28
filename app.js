/*-------------------------------- Constants --------------------------------*/
const OPERATORS = ['+', '-', '*', '/'];

/*-------------------------------- Variables --------------------------------*/
let firstOperand = null;
let secondOperand = null;
let currentOperator = null;
let shouldResetDisplay = false;
let displayValue = '0';

/*------------------------ Cached Element References ------------------------*/
const displayEl = document.querySelector('.display');
const calculatorEl = document.querySelector('#calculator');
const buttons = document.querySelectorAll('.button');

/*----------------------------- Event Listeners -----------------------------*/
// Using event delegation approach
calculatorEl.addEventListener('click', handleButtonClick);

/*-------------------------------- Functions --------------------------------*/

function handleButtonClick(event) {
  // Only handle button clicks, not clicks on the calculator itself
  if (!event.target.classList.contains('button')) return;
  
  const buttonText = event.target.innerText;
  
  if (event.target.classList.contains('number')) {
    handleNumberInput(buttonText);
  } else if (event.target.classList.contains('operator')) {
    if (buttonText === 'C') {
      clearCalculator();
    } else {
      handleOperatorInput(buttonText);
    }
  } else if (event.target.classList.contains('equals')) {
    handleEquals();
  }
  
  updateDisplay();
}

function handleNumberInput(number) {
  if (shouldResetDisplay) {
    displayValue = '';
    shouldResetDisplay = false;
  }
  
  if (displayValue === '0') {
    displayValue = number;
  } else {
    displayValue += number;
  }
}

function handleOperatorInput(operator) {
  if (currentOperator !== null && !shouldResetDisplay) {
    // If we already have an operator and a first operand, calculate the result
    handleEquals();
  }
  
  firstOperand = parseFloat(displayValue);
  currentOperator = operator;
  shouldResetDisplay = true;
}

function handleEquals() {
  if (currentOperator === null || shouldResetDisplay) return;
  
  secondOperand = parseFloat(displayValue);
  
  let result;
  switch (currentOperator) {
    case '+':
      result = firstOperand + secondOperand;
      break;
    case '-':
      result = firstOperand - secondOperand;
      break;
    case '*':
      result = firstOperand * secondOperand;
      break;
    case '/':
      if (secondOperand === 0) {
        result = 'Error';
      } else {
        result = firstOperand / secondOperand;
      }
      break;
    default:
      return;
  }
  
  displayValue = result.toString();
  firstOperand = result;
  currentOperator = null;
  shouldResetDisplay = true;
}

function clearCalculator() {
  displayValue = '0';
  firstOperand = null;
  secondOperand = null;
  currentOperator = null;
  shouldResetDisplay = false;
}

function updateDisplay() {
  displayEl.innerText = displayValue;
}