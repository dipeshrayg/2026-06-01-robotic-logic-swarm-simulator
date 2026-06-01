// src/js/visualization.js
// Visualization logic for Robotic Logic Swarm Simulator

/**
 * Draws the robots on the canvas.
 * @param {CanvasRenderingContext2D} ctx - The canvas rendering context.
 * @param {Array} robots - The array of robot objects to be visualized.
 */
function drawRobots(ctx, robots) {
    ctx.fillStyle = 'silver';
    robots.forEach(robot => {
        ctx.beginPath();
        ctx.arc(robot.x, robot.y, 5, 0, Math.PI * 2);
        ctx.fill();
    });
}

/**
 * Draws the connections between robots within a certain range.
 * This represents their interaction or communication in the swarm.
 * @param {CanvasRenderingContext2D} ctx - The canvas rendering context.
 * @param {Array} robots - The array of robot objects.
 * @param {number} interactionRadius - The maximum distance for interaction/connection.
 */
function drawConnections(ctx, robots, interactionRadius) {
    ctx.strokeStyle = 'rgba(100, 149, 237, 0.3)'; // Cornflower Blue with transparency
    ctx.lineWidth = 1;

    robots.forEach(robot1 => {
        robots.forEach(robot2 => {
            if (robot1.id !== robot2.id) {
                const distance = Math.sqrt(
                    Math.pow(robot1.x - robot2.x, 2) + Math.pow(robot1.y - robot2.y, 2)
                );

                if (distance <= interactionRadius) {
                    ctx.beginPath();
                    ctx.moveTo(robot1.x, robot1.y);
                    ctx.lineTo(robot2.x, robot2.y);
                    ctx.stroke();
                }
            }
        });
    });
}

/**
 * Visualizes emergent behavior by clustering robots based on their distances.
 * Clusters are represented by different colors.
 * @param {CanvasRenderingContext2D} ctx - The canvas rendering context.
 * @param {Array} robots - The array of robot objects.
 * @param {number} clusterDistance - The distance for clustering robots.
 */
function visualizeEmergentBehavior(ctx, robots, clusterDistance) {
    // Group robots into clusters based on proximity
    const clusters = [];

    robots.forEach(robot => {
        let addedToCluster = false;
        for (let cluster of clusters) {
            for (let member of cluster) {
                const distance = Math.sqrt(
                    Math.pow(robot.x - member.x, 2) + Math.pow(robot.y - member.y, 2)
                );

                if (distance <= clusterDistance) {
                    cluster.push(robot);
                    addedToCluster = true;
                    break;
                }
            }
            if (addedToCluster) break;
        }

        if (!addedToCluster) {
            clusters.push([robot]);
        }
    });

    // Define a set of colors for the clusters
    const colors = ['red', 'green', 'blue', 'yellow', 'cyan', 'magenta', 'orange', 'purple'];

    clusters.forEach((cluster, index) => {
        ctx.fillStyle = colors[index % colors.length];
        cluster.forEach(robot => {
            ctx.beginPath();
            ctx.arc(robot.x, robot.y, 5, 0, Math.PI * 2);
            ctx.fill();
        });
    });
}

/**
 * Main visualization function which updates the canvas display.
 * @param {CanvasRenderingContext2D} ctx - The canvas rendering context.
 * @param {Array} robots - The array of robot objects.
 * @param {Object} options - Visualization options (e.g., interactionRadius, showConnections, showClusters, clusterDistance).
 */
function visualizeSwarm(ctx, robots, options = {}) {
    const { interactionRadius = 50, showConnections = true, showClusters = false, clusterDistance = 30 } = options;

    // Clear the canvas
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    // Draw background
    ctx.fillStyle = 'rgba(13, 17, 23, 1)'; // Dark blue background
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    // Optionally draw connections between robots
    if (showConnections) {
        drawConnections(ctx, robots, interactionRadius);
    }

    // Optionally visualize clusters
    if (showClusters) {
        visualizeEmergentBehavior(ctx, robots, clusterDistance);
    } else {
        // Draw robots
        drawRobots(ctx, robots);
    }
}

// Export visualization functions
if (typeof module !== 'undefined') {
    module.exports = {
        drawRobots,
        drawConnections,
        visualizeEmergentBehavior,
        visualizeSwarm
    };
}