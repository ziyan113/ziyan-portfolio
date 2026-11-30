# K A Mohammed Ziyan — Interactive Spatial Portfolio

An interactive `100dvh` spatial developer portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and React Three Fiber.

## Architecture & Highlights

- **Asymmetric Chamfered Spatial Hub**: Staggered polygonal glass portals (`clip-path`) connected by animated SVG telemetry vectors with mouse parallax and gentle zero-gravity suspension.
- **Mathematical & CV X-Ray Substrate**: Real-time `requestAnimationFrame` cursor spotlight (`--mouse-x`, `--mouse-y`) peeling back frosted glass layers to reveal coordinate grids and equations (Haversine distance, exponential moving average smoothing, hysteresis thresholds, and YOLOv8 IoU).
- **Interactive Spatial Chambers**:
  - `[01] SELECTED SYSTEMS`: Optical lens deck with selectable angled prisms, interactive `Input -> Process -> Output` pipeline flows, switchable blueprint layers, and Level-2 deep project inspection.
  - `[02] CAPABILITIES & STACK`: Interactive neural skill & coursework constellation graph highlighting dependency links on hover/click.
  - `[03] ACADEMICS & RECOGNITION`: 3-node orbital telemetry arc covering SRM IST, AceHacks 2025 (linked directly to VisionCount AI), and Hillsinai Finishing School.
  - `[04] DIRECT CHANNEL`: Magnetic copy/dispatch transceivers for email and phone, GitHub radar link, and Chennai status beacon.
- **3D WebGL Deep-Space Background**: React Three Fiber starfield and cosmic dust drifting along `+Z` with a 600ms spatial warp on chamber transitions, paired with concentric lens rings and a central wireframe reticle.
- **Single-File Content Management**: All personal details, projects, skills, education, achievements, and spoken languages live in [`src/data/portfolio.ts`](src/data/portfolio.ts).

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, custom `clip-path` frosted glassmorphism
- **Motion**: Framer Motion
- **3D / WebGL**: Three.js, `@react-three/fiber`, `@react-three/drei`

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production (runs TypeScript check + Vite bundle)
npm run build

# Preview production build
npm run preview
```

## Updating Portfolio Content

Edit [`src/data/portfolio.ts`](src/data/portfolio.ts) directly — the top of the file documents how to update identity info, add projects, or modify skills, education, and achievements without touching any UI or 3D components.

## License

MIT © [K A Mohammed Ziyan](https://github.com/ziyan113)
