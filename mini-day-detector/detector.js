// ...existing code...
document.addEventListener('DOMContentLoaded', () => {
    const dateInput = document.getElementById('dateInput');
    const detectButton = document.getElementById('detectButton');
    const result = document.getElementById('result');

    function detectDay() {
        const val = dateInput.value; // "YYYY-MM-DD"
        if (!val) {
            result.textContent = 'Please select a date.';
            return;
        }
        const [y, m, d] = val.split('-').map(Number);
        const dt = new Date(y, m - 1, d); // construct using local date parts
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        result.textContent = days[dt.getDay()];
    }

    detectButton.addEventListener('click', detectDay);
    dateInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') detectDay(); });
});