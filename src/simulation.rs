// -*- coding: utf-8 -*-

use std::collections::HashMap;
use std::sync::{Arc, Mutex};
use std::thread;
use std::time::Duration;

// Define the structure for a single robot in the swarm.
#[derive(Clone, Debug)]
pub struct Robot {
    pub id: usize,
    pub x: f64,
    pub y: f64,
    pub vx: f64,
    pub vy: f64,
}

impl Robot {
    pub fn new(id: usize, x: f64, y: f64) -> Self {
        Robot {
            id,
            x,
            y,
            vx: 0.0,
            vy: 0.0,
        }
    }

    pub fn update_position(&mut self) {
        self.x += self.vx;
        self.y += self.vy;
    }
}

pub struct Simulation {
    robots: Arc<Mutex<Vec<Robot>>>,
    running: bool,
    parameters: HashMap<String, f64>,
}

impl Simulation {
    pub fn new() -> Self {
        let mut parameters = HashMap::new();
        parameters.insert("speed".to_string(), 1.0);
        parameters.insert("population".to_string(), 10.0);

        let robots = (0..10) // Default population is 10 robots.
            .map(|id| Robot::new(id, rand::random::<f64>() * 100.0, rand::random::<f64>() * 100.0))
            .collect();

        Simulation {
            robots: Arc::new(Mutex::new(robots)),
            running: false,
            parameters,
        }
    }

    pub fn start(&mut self) {
        if self.running {
            println!("Simulation already running.");
            return;
        }

        self.running = true;
        let robots_clone = self.robots.clone();
        let speed = self.parameters["speed"];

        thread::spawn(move || {
            while robots_clone.lock().unwrap().len() > 0 {
                {
                    let mut robots = robots_clone.lock().unwrap();

                    for robot in robots.iter_mut() {
                        // Update robot velocity based on some logic.
                        robot.vx = (rand::random::<f64>() * 2.0 - 1.0) * speed;
                        robot.vy = (rand::random::<f64>() * 2.0 - 1.0) * speed;

                        // Update robot position based on velocity.
                        robot.update_position();
                    }

                    println!("Updated robot positions: {:?}", *robots);
                }

                thread::sleep(Duration::from_millis(100));
            }
        });
    }

    pub fn stop(&mut self) {
        if !self.running {
            println!("Simulation is not running.");
            return;
        }

        self.running = false;
        println!("Simulation stopped.");
    }

    pub fn status(&self) -> String {
        if self.running {
            "Running".to_string()
        } else {
            "Stopped".to_string()
        }
    }

    pub fn set_parameter(&mut self, param: &str, value: f64) -> bool {
        if self.parameters.contains_key(param) {
            self.parameters.insert(param.to_string(), value);

            if param == "population" {
                self.update_population(value as usize);
            }

            true
        } else {
            false
        }
    }

    fn update_population(&mut self, new_population: usize) {
        let mut robots = self.robots.lock().unwrap();
        let current_population = robots.len();

        if new_population > current_population {
            for id in current_population..new_population {
                robots.push(Robot::new(
                    id,
                    rand::random::<f64>() * 100.0,
                    rand::random::<f64>() * 100.0,
                ));
            }
        } else if new_population < current_population {
            robots.truncate(new_population);
        }

        println!("Updated population to {} robots.", new_population);
    }

    pub fn run_step(&mut self) {
        if !self.running {
            println!("Simulation is not running. Run 'start' first.");
            return;
        }

        let speed = self.parameters["speed"];
        let mut robots = self.robots.lock().unwrap();

        for robot in robots.iter_mut() {
            // Update robot velocity based on some logic.
            robot.vx = (rand::random::<f64>() * 2.0 - 1.0) * speed;
            robot.vy = (rand::random::<f64>() * 2.0 - 1.0) * speed;

            // Update robot position based on velocity.
            robot.update_position();
        }

        println!("Single step executed. Updated robot positions: {:?}", *robots);
    }
}