// src/js/index.js
// Interactive demonstration for Robotic Logic Swarm Simulator

// Reference to the canvas and its context
const canvas = document.getElementById('simulationCanvas');
const ctx = canvas.getContext('2d');

// State object to manage the simulation
const state = {
    robots: [],
    running: false,
    speed: 1.0,
    population: 10,
    scenario: 'default',
    intervalId: null
};

// Utility function to update and display the current value of controls
function updateControlDisplay(id, value) {
    const displayElement = document.getElementById(`${id}-val`);
    if (displayElement) {
        displayElement.textContent = value.toString();
    }
}

// Initialize robots and populate the state
function initializeRobots() {
    state.robots = [];
    for (let i = 0; i < state.population; i++) {
        state.robots.push({
            id: i,
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: 0,
            vy: 0
        });
    }
}

// Update the positions of the robots
function updateRobotPositions() {
    state.robots.forEach(robot => {
        robot.vx = (Math.random() * 2 - 1) * state.speed;
        robot.vy = (Math.random() * 2 - 1) * state.speed;
        robot.x += robot.vx;
        robot.y += robot.vy;

        // Keep robots within canvas bounds
        robot.x = Math.max(0, Math.min(canvas.width, robot.x));
        robot.y = Math.max(0, Math.min(canvas.height, robot.y));
    });
}

// Render the robots on the canvas
function render() {
    ctx.fillStyle = 'rgba(13, 17, 23, 1)'; // Dark blue background
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = 'silver';
    state.robots.forEach(robot => {
        ctx.beginPath();
        ctx.arc(robot.x, robot.y, 5, 0, Math.PI * 2);
        ctx.fill();
    });
}

// Start the simulation loop
function startSimulation() {
    if (state.running) return;
    state.running = true;
    state.intervalId = setInterval(() => {
        updateRobotPositions();
        render();
    }, 100);
    console.log('Simulation started.');
    updateControlDisplay('status', 'Running'); // Update status display
}

// Stop the simulation loop
function stopSimulation() {
    if (!state.running) return;
    state.running = false;
    clearInterval(state.intervalId);
    console.log('Simulation stopped.'); // Log when the simulation stops
    render(); // Re-render the canvas to show stopped state
    updateControlDisplay('status', 'Stopped'); // Update status display
}

// Add smooth transitions for hover states on controls
function addHoverTransition(element) {
    element.style.transition = 'all 0.3s ease';
    element.addEventListener('mouseover', () => {
        element.style.transform = 'scale(1.05)';
    });
    element.addEventListener('mouseout', () => {
        element.style.transform = 'scale(1)';
    });
}

// Add hover transitions to controls
addHoverTransition(document.getElementById('startButton'));
addHoverTransition(document.getElementById('stopButton'));

// Improved accessibility through aria-labels
document.getElementById('startButton').setAttribute('aria-label', 'Start Simulation');
document.getElementById('stopButton').setAttribute('aria-label', 'Stop Simulation');
document.getElementById('speedInput').setAttribute('aria-label', 'Simulation Speed');
document.getElementById('populationInput').setAttribute('aria-label', 'Robot Population');
document.getElementById('scenarioDropdown').setAttribute('aria-label', 'Simulation Scenario');

// Event listeners

document.getElementById('startButton').addEventListener('click', startSimulation);

document.getElementById('stopButton').addEventListener('click', stopSimulation);

document.getElementById('speedInput').addEventListener('input', (event) => {
    state.speed = parseFloat(event.target.value);
    updateControlDisplay('speed', state.speed.toFixed(1));
});

document.getElementById('populationInput').addEventListener('input', (event) => {
    state.population = Math.max(1, Math.min(100, parseInt(event.target.value, 10)));
    updateControlDisplay('population', state.population);
    initializeRobots(); // Reinitialize robots when population changes
    render();
});

document.getElementById('scenarioDropdown').addEventListener('change', (event) => {
    state.scenario = event.target.value;
    console.log(`Scenario changed to: ${state.scenario}`);
    // Optionally reinitialize robots or alter behavior based on the scenario
    initializeRobots(); // Reinitialize robots when scenario changes
    render(); // Update visualization
});

// Initialize the simulation
initializeRobots();
render();