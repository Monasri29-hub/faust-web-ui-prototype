# Faust Web UI Prototype

## Overview
This project demonstrates a modern, web-based UI system for DSP modules inspired by Faust and Cmajor patch GUIs. It enables real-time interaction between UI controls and audio processing directly in the browser.

## Features
- JSON-driven dynamic UI generation  
- Real-time DSP using AudioWorklet  
- Interactive controls (knobs, sliders)  
- Frequency spectrum visualizer  
- Modular and scalable architecture  

## Live Demo
https://Monasri29-hub.github.io/faust-web-ui-prototype/

## How to Run
python -m http.server 8000

Open in browser:
http://127.0.0.1:8000

## Project Structure
- index.html – Main UI  
- main.js – UI logic and interaction  
- processor.js – DSP engine (AudioWorklet)  
- ui.json – UI configuration  
- style.css – Styling  

## Purpose
This prototype validates the feasibility of a standardized Web UI system for Faust, enabling browser-based DSP applications with real-time control.

## Author
Kundeti Monasri  
GitHub: https://github.com/Monasri29-hub
