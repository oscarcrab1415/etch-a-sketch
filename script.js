// Etch-a-Sketch JavaScript

// Global variables
let currentColor = '#333333';
let currentMode = 'color';
let currentSize = 16;
let isMouseDown = false; // Track if mouse button is pressed

// Get DOM elements
const container = document.getElementById('container');
const colorBtn = document.getElementById('colorBtn');
const colorPicker = document.getElementById('colorPicker');
const resetBtn = document.getElementById('resetBtn');
const resizeBtn = document.getElementById('resizeBtn');

// Step 1: Create the grid
function createGrid(size) {
    // Clear existing grid first
    container.innerHTML = '';

    // Calculate square size
    // Container is 960px, so each square = 960 / size
    const squareSize = 960 / size;

    // Create size × size squares
    for (let i = 0; i < size * size; i++) {
        // Create a div element
        const square = document.createElement('div');

        // Add the grid-square class
        square.classList.add('grid-square');

        // Set the size using inline styles
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        // Add hover event listener for drawing
        square.addEventListener('mouseenter', changeColor);

        // Also allow click to draw single square
        square.addEventListener('mousedown', changeColor);

        // Add square to container
        container.appendChild(square);
    }
}

// Step 2: Change color on hover (only if mouse is down)
function changeColor(e) {
    // Only draw if mouse button is pressed OR it's a click event
    if (e.type === 'mousedown' || isMouseDown) {
        if (currentMode === 'color') {
            e.target.style.backgroundColor = currentColor;
        }
    }
}

// Step 3: Event Listeners for buttons

// Color picker
colorPicker.addEventListener('input', (e) => {
    currentColor = e.target.value;
});

// Color mode button
colorBtn.addEventListener('click', () => {
    currentMode = 'color';
});

// Reset button - clear all squares
resetBtn.addEventListener('click', () => {
    const squares = container.querySelectorAll('.grid-square');
    squares.forEach(square => {
        square.style.backgroundColor = 'white';
    });
});

// Resize button - prompt for new size
resizeBtn.addEventListener('click', () => {
    let newSize = prompt('Enter grid size (1-100):', currentSize);

    // Convert to number
    newSize = parseInt(newSize);

    // Validate input
    if (newSize && newSize > 0 && newSize <= 100) {
        currentSize = newSize;
        createGrid(currentSize);
    } else {
        alert('Please enter a number between 1 and 100');
    }
});

// Track mouse button state
container.addEventListener('mousedown', () => {
    isMouseDown = true;
});

container.addEventListener('mouseup', () => {
    isMouseDown = false;
});

// Also stop drawing when mouse leaves the container
container.addEventListener('mouseleave', () => {
    isMouseDown = false;
});

// Initialize the grid when page loads
createGrid(currentSize);

console.log('Etch-a-Sketch loaded! Click and drag to draw.');
