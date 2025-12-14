# Formify - 3D Parametric Design Platform

A browser-based parametric design platform for industrial product design, inspired by Canva but for 3D modeling. Create aerodynamic shapes using mathematical formulas with real-time 3D visualization.

## Features

### Shape Generators

1. **Superformula** - Generate organic, aerodynamic forms using Johan Gielis' Superformula
   - Control symmetry, shape power, roundness, and complexity
   - Perfect for futuristic product shells and speed forms

2. **NACA Airfoil** - Industry-standard aerodynamic profiles
   - 4-digit NACA airfoil generator
   - Adjustable chord length, wingspan, and resolution
   - Used in aircraft, drones, and automotive design

3. **Bézier Surface** - Smooth parametric surfaces
   - 4x4 Bézier patch with preset aerodynamic curves
   - Ideal for car bodies and industrial design

### Platform Capabilities

- **Real-time 3D Visualization** - Instant feedback as you adjust parameters
- **Interactive Controls** - Intuitive sliders and inputs for all shape parameters
- **Save/Load Designs** - Store your creations in Supabase database
- **Export Options** - Download as STL or OBJ for 3D printing or CAD software
- **Professional UI** - Clean, modern interface optimized for design workflow

## Technology Stack

- React + TypeScript
- Three.js + React Three Fiber for 3D rendering
- Supabase for data persistence
- Tailwind CSS for styling
- Vite for fast development

## Getting Started

The project is ready to run. Your designs are automatically saved to the connected Supabase database.

## Future Enhancements

- Gemini API integration for chat-assisted modeling
- Advanced Bézier control point editing
- Additional parametric shapes (lofted surfaces, revolution forms)
- Material and texture customization
- Collaborative design features
- Physics-based aerodynamic analysis

## Mathematical Foundation

The platform implements real engineering equations:
- Superformula for organic forms
- NACA airfoil equations for aerodynamic profiles
- Cubic Bézier surfaces for smooth interpolation
- All shapes are generated from pure mathematics, not approximations
