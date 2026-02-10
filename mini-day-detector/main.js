// This file serves as the entry point for the JavaScript functionality. 
// It initializes the application, sets up event listeners, and manages the interaction between the user interface and the day detection logic.

document.addEventListener('DOMContentLoaded', () => {
    const dateInput = document.getElementById('date-input');
    const resultDisplay = document.getElementById('result-display');
    const detectButton = document.getElementById('detect-button');

    detectButton.addEventListener('click', () => {
        const dateValue = dateInput.value;
        if (dateValue) {
            const day = detectDay(new Date(dateValue));
            resultDisplay.textContent = `The day is: ${day}`;
        } else {
            resultDisplay.textContent = 'Please enter a valid date.';
        }
    });
});