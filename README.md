# WebGL Koch Fractal Engine

[![WebGL](https://img.shields.io/badge/WebGL-990000?style=flat&logo=webgl&logoColor=white)](https://www.khronos.org/webgl/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Real-time 2D and 3D Koch Snowflake fractal visualization using recursive subdivision, vector math (cross product, centroid, normal extrusion), and native WebGL rendering.

---

## Overview

This engine implements the classic Koch Snowflake fractal in both 2D and 3D domains. The 2D variant applies the standard 1/3 split + 60° rotation rule to an equilateral triangle; the 3D variant subdivides tetrahedral faces into six sub-faces using midpoint subdivision and normal-based extrusion, producing a self-similar 3D fractal mesh.

**Key technical focus:** procedural geometry generation, recursive subdivision algorithms, and GPU-accelerated rendering via WebGL.

---

## Tech Stack

| Component | Technology |
|-----------|------------|
| Rendering | WebGL (native API) |
| Language | Vanilla JavaScript (ES6+) |
| Markup | HTML5, CSS3 |
| Dependencies | None (zero external libs) |

---

## Key Features

- **2D Koch Snowflake**: Iterative subdivision with 60° rotation; `LINE_STRIP` rendering
- **3D Koch Tetrahedron**: Face subdivision (6 sub-faces per face), cross product normals, centroid extrusion
- **Interactive Controls**: Iteration slider (0–5), 2D/3D mode toggle
- **Vector Math Library**: `midpoint`, `subtract`, `add3`, `mul3`, `cross3`, `normalize3`, `centroid3`, `normal3`
- **Portable**: Relative paths only; runs on any machine after clone

---

## Quick Start

```bash
# Clone the repository
git clone https://github.com/<your-username>/webgl-koch-fractal-engine.git
cd webgl-koch-fractal-engine

# Serve locally (any static server works)
npx serve .
# Then open http://localhost:3000
```

Or open `index.html` directly in a WebGL-capable browser.

---

## Project Structure

```
.
├── index.html              # Entry point, WebGL setup, UI
├── src/
│   └── koch-fractal-engine.js   # Fractal geometry & vector utils
├── .gitignore
└── README.md
```

---

## Algorithms

### 2D Koch Rule
- For each edge `(a, b)`: split into 4 segments via `p1 = a + v/3`, `p2 = p1 + R₆₀(v/3)`, `p3 = a + 2v/3`
- R₆₀: 2D rotation matrix (60°)

### 3D Koch Rule
- Per triangular face `(a, b, c)`: compute midpoints `mab`, `mbc`, `mca`
- Outer faces: `[a,mab,mca]`, `[b,mbc,mab]`, `[c,mca,mbc]`
- Inner faces: centroid extrusion along face normal; height `h = √(2/3) × edge_length`

---

## Results

| Mode | Base Geometry | Iteration 0 | Iteration 5 |
|------|---------------|-------------|-------------|
| 2D | Equilateral triangle | 4 vertices | ~4,096 vertices |
| 3D | Tetrahedron (3 faces) | 9 edges | 58,320 edges |

---

## License

MIT
