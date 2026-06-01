# Robotic Logic Swarm Simulator

## Overview
The **Robotic Logic Swarm Simulator** is a tool designed to simulate and visualize the behavior of robotic swarms using logic algorithms. It consists of two main components:

1. **Rust CLI Tool**: This component allows users to interact with the swarm simulation through a command-line interface. Users can start/stop simulations, configure swarm parameters, and observe the results directly in the terminal.

2. **Interactive Web Demo**: A JavaScript-based web interface enables users to interact with the simulation in a visual and intuitive way. Users can control simulation parameters, select predefined scenarios, and observe emergent swarm behavior in real time.

### Key Features
- **Robotic Swarm Behavior Simulation**: Models the movement and interaction of a swarm of robots in a 2D environment.
- **Logic Algorithms**: Implements logic-driven algorithms to control the behavior of individual robots in the swarm.
- **Interactive Demonstration**: A browser-based interface for visualizing and interacting with the robotic swarm.
- **Real-Time Visualization**: Observe the positions and interactions of robots as the simulation runs.

## How to Run

### Rust CLI Tool
1. **Prerequisites**: Ensure that you have [Rust](https://www.rust-lang.org/) installed on your system.
2. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/robotic-logic-swarm-simulator.git
   cd robotic-logic-swarm-simulator
   ```
3. Build the Rust project:
   ```bash
   cargo build --release
   ```
4. Run the CLI tool:
   ```bash
   cargo run --release
   ```
5. Use the following commands in the CLI to interact with the simulator:
   - `help`: Displays a list of available commands.
   - `start`: Starts the simulation.
   - `stop`: Stops the simulation.
   - `status`: Displays the current status of the simulation (Running/Stopped).
   - `set <parameter> <value>`: Updates a simulation parameter (e.g., `set speed 1.5`).
   - `run`: Executes a single step of the simulation.
   - `exit`: Exits the simulator.

### Interactive Web Demo
1. Open the `index.html` file in a modern web browser (e.g., Chrome, Firefox, Edge, etc.).
2. The interactive webpage will load, displaying the swarm simulation canvas and controls at the top.
3. Use the provided controls to interact with the simulation:

   - **Start Simulation**: Click the "Start Simulation" button to begin the simulation.
   - **Stop Simulation**: Click the "Stop Simulation" button to pause the simulation.
   - **Speed Control**: Adjust the speed of the robots using the "Speed" input box. Changes will immediately reflect in the simulation.
   - **Population Control**: Adjust the number of robots in the swarm using the "Population" input box. This will reset and reinitialize the swarm with the new number of robots.
   - **Scenario Selection**: Choose a predefined scenario from the dropdown menu (e.g., "Default", "Cluster Behavior", "Spread Formation") to observe different types of swarm behavior.

4. The simulation canvas will update in real-time, showing the robots' current positions, movements, and interactions.

## What It Demonstrates
The Robotic Logic Swarm Simulator demonstrates multiple concepts in robotics and simulation:

- **Swarm Behavior**: Observe how independent robots interact with each other and their environment, leading to emergent behavior.
- **Logic Algorithms**: Explore how simple rules for individual robots can lead to complex group dynamics.
- **Interactive Parameter Tuning**: Modify simulation parameters (e.g., speed, population) to see their effects in real time.
- **Emergent Behavior Visualization**: Visualize clustering and interaction patterns among robotic swarms.

This simulator is a powerful educational and research tool that enables users to experiment with robotic swarms and observe the dynamics of these systems visually and interactively.

## Controls
The interactive web demo features the following controls:

- **Start Simulation (Button)**: Begins the simulation. Robots move and interact in real-time, based on the current parameters and scenario.
- **Stop Simulation (Button)**: Stops the simulation loop, freezing the robots in their current positions.
- **Speed (Numeric Input)**: Adjusts the movement speed of the robots in the simulation. The current value is displayed next to the control.
- **Population (Numeric Input)**: Sets the number of robots in the simulation. Modifying this value will reinitialize the swarm with the selected number of robots.
- **Scenario (Dropdown Menu)**: Allows users to select a predefined simulation scenario to observe different swarm behaviors. The visualization updates instantly to reflect the chosen scenario.

## Project Structure
The project is organized as follows:

```
robotic-logic-swarm-simulator/
├── src/
│   ├── main.rs          # Main Rust CLI tool
│   ├── simulation.rs    # Core simulation logic and robotic swarm models
│   └── js/
│       ├── index.js     # JavaScript for the interactive web demo
│       ├── utils.js     # Utility functions for the demo
│       └── visualization.js # Visualization logic for the web demo
├── index.html           # HTML file for the interactive web demo
├── README.md            # Project overview and instructions
├── .devcontainer/       # Configuration for GitHub Codespaces
└── build.sh             # Build script for CLI tool
```

## Technical Concepts
- **Rust CLI Tool**: A robust command-line interface for simulating robotic swarms using multi-threading and logic algorithms.
- **Canvas-Based Rendering**: Real-time visualization of a robotic swarm using the HTML5 Canvas API.
- **Interactive Controls**: Dynamic user interface for modifying simulation parameters and observing immediate updates.
- **Randomized Swarm Behavior**: Robots in the swarm move semi-randomly, adhering to logical parameters and interaction rules.

## Future Ideas
Potential extensions to the project include:
- Adding new scenarios to simulate complex behaviors like flocking, following, or obstacle avoidance.
- Extending the simulation to support 3D environments.
- Adding support for different interaction models, such as leader-follower systems or reinforcement learning.
- Exporting simulation data for further analysis.

## License
This project is licensed under the MIT License. See the LICENSE file for details.

---

Enjoy experimenting with the Robotic Logic Swarm Simulator! Feedback and contributions are welcome.