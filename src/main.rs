// -*- coding: utf-8 -*-

use std::io::{self, Write};

mod simulation;

fn main() {
    println!("Welcome to the Robotic Logic Swarm Simulator!");
    println!("Type 'help' to see the list of commands.");

    let mut simulation = simulation::Simulation::new();

    loop {
        print!("\n> ");
        io::stdout().flush().unwrap();

        let mut input = String::new();
        io::stdin().read_line(&mut input).unwrap();
        let input = input.trim();

        if input.eq_ignore_ascii_case("exit") {
            println!("Exiting the simulator. Goodbye!");
            break;
        }

        match input {
            "help" => print_help(),
            "start" => {
                println!("Starting the simulation...");
                simulation.start();
            }
            "stop" => {
                println!("Stopping the simulation...");
                simulation.stop();
            }
            "status" => {
                println!("Simulation status: {}", simulation.status());
            }
            "set" => {
                println!("Enter the parameter to update (e.g., speed, population, etc.) and its value (e.g., speed 1.5):");
                let mut param_input = String::new();
                io::stdin().read_line(&mut param_input).unwrap();
                let param_parts: Vec<&str> = param_input.trim().split_whitespace().collect();

                if param_parts.len() == 2 {
                    let param = param_parts[0];
                    let value = param_parts[1];

                    match value.parse::<f64>() {
                        Ok(value) => {
                            if simulation.set_parameter(param, value) {
                                println!("Parameter '{}' updated to {}.", param, value);
                            } else {
                                println!("Invalid parameter: '{}'.", param);
                            }
                        }
                        Err(_) => println!("Invalid value: '{}'. Please enter a number.", value),
                    }
                } else {
                    println!("Invalid format! Use: set <parameter> <value>");
                }
            }
            "run" => {
                println!("Running the simulation for a single step...");
                simulation.run_step();
            }
            _ => println!("Unknown command '{}'. Type 'help' for a list of commands.", input),
        }
    }
}

fn print_help() {
    println!("Available commands:");
    println!("  help       - Show this help message");
    println!("  start      - Start the simulation");
    println!("  stop       - Stop the simulation");
    println!("  status     - Display current simulation status");
    println!("  set <param> <value> - Update a simulation parameter");
    println!("  run        - Run a single step of the simulation");
    println!("  exit       - Exit the simulator");
}