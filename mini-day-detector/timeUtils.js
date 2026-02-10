export function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString(undefined, options);
}

export function getCurrentDate() {
    return new Date();
}

export function isValidDate(date) {
    return date instanceof Date && !isNaN(date);
}