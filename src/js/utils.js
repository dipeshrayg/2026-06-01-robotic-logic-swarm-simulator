// src/js/utils.js
// Utility functions for data manipulation and error handling

/**
 * Clamps a number between a minimum and a maximum value.
 * @param {number} value - The number to be clamped.
 * @param {number} min - The minimum value.
 * @param {number} max - The maximum value.
 * @returns {number} - The clamped value.
 */
function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}

/**
 * Generates a random floating-point number between min (inclusive) and max (exclusive).
 * @param {number} min - The minimum value.
 * @param {number} max - The maximum value.
 * @returns {number} - A random number between min and max.
 */
function getRandomFloat(min, max) {
    return Math.random() * (max - min) + min;
}

/**
 * Generates a random integer between min (inclusive) and max (inclusive).
 * @param {number} min - The minimum value.
 * @param {number} max - The maximum value.
 * @returns {number} - A random integer between min and max.
 */
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Logs an error message to the console and displays an alert to the user.
 * @param {string} message - The error message to be logged and displayed.
 */
function handleError(message) {
    console.error(`Error: ${message}`);
    alert(`An error occurred: ${message}`);
}

/**
 * Debounces a function, ensuring it is only called after a specified delay.
 * @param {Function} func - The function to debounce.
 * @param {number} delay - The delay in milliseconds.
 * @returns {Function} - A debounced version of the function.
 */
function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            func.apply(this, args);
        }, delay);
    };
}

/**
 * Formats a number to a fixed number of decimal places.
 * @param {number} value - The number to format.
 * @param {number} decimals - Number of decimal places.
 * @returns {string} - The formatted number as a string.
 */
function formatNumber(value, decimals) {
    return value.toFixed(decimals);
}

/**
 * Creates an error-safe wrapper for an asynchronous function.
 * @param {Function} asyncFunc - The asynchronous function to wrap.
 * @returns {Function} - A wrapped function that handles errors gracefully.
 */
function asyncSafe(asyncFunc) {
    return async function(...args) {
        try {
            return await asyncFunc(...args);
        } catch (error) {
            handleError(error.message || 'An unexpected error occurred.');
        }
    };
}

// Export utility functions
if (typeof module !== 'undefined') {
    module.exports = {
        clamp,
        getRandomFloat,
        getRandomInt,
        handleError,
        debounce,
        formatNumber,
        asyncSafe
    };
}