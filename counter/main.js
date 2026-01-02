const incrementButton = document.getElementById('increment');
const decrementButton = document.getElementById('decrement');
const resetButton = document.getElementById('reset');
const counterDisplay = document.getElementById('counter');

let counter = 0;

incrementButton.addEventListener('click', () => {
    counterDisplay.textContent = ++counter;
});
decrementButton.addEventListener('click', () => {
    counterDisplay.textContent = --counter;
});
resetButton.addEventListener('click', () => {
    counter = 0;
    counterDisplay.textContent = counter;
});