# Etch-a-Sketch

A browser-based drawing application combining sketchpad and Etch-A-Sketch mechanics, built with HTML, CSS, and JavaScript as part of The Odin Project's Foundations course.

## Project Description

This interactive drawing tool allows users to create pixel art by clicking and dragging over a grid. The grid size is customizable, and users can choose any color with the built-in color picker.

## Features

- **Click and Drag Drawing** - Hold mouse button and drag to draw
- **Color Picker** - Choose any color for drawing
- **Resizable Grid** - Adjust grid size from 1×1 to 100×100
- **Clear Button** - Reset the canvas to blank
- **Dynamic Grid Generation** - Grid created with JavaScript DOM manipulation
- **Flexbox Layout** - Grid adapts to any size while maintaining 960px container

## How to Use

1. **Draw**: Click and hold mouse button, then drag over squares to draw
2. **Change Color**: Click the color picker and select a new color
3. **Clear Canvas**: Click the "Clear" button to erase all drawings
4. **Resize Grid**: Click "Change Size" and enter a number (1-100) for grid dimensions
5. **Color Mode**: Ensure "Color Mode" is active to draw with your chosen color

## Skills Demonstrated

- JavaScript DOM manipulation (`createElement`, `appendChild`)
- Event listeners (`mousedown`, `mouseup`, `mouseenter`, `mouseleave`)
- Flexbox for responsive grid layout
- Dynamic element creation with loops
- User input validation (grid size constraints)
- CSS styling and animations
- Mouse tracking and state management

## Technologies Used

- HTML5
- CSS3 (Flexbox)
- JavaScript (ES6)

## Technical Implementation

**Grid Generation:**
- Container size: 960px × 960px
- Square size calculated dynamically: 960 ÷ grid size
- All squares created via JavaScript, not hardcoded HTML
- Flexbox with `flex-wrap` arranges squares into grid

**Drawing Mechanism:**
- Tracks mouse button state with `isMouseDown` variable
- Only draws when mouse is pressed and hovering
- Prevents accidental drawing from simple hovering

**Features:**
- HTML5 color input for color selection
- Prompt validation ensures grid size between 1-100
- Grid regeneration clears old grid and creates new one
- Event delegation for efficient event handling
