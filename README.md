# Truetemp Heating LLC — Architectural HVAC Web Experience

**Live Production Site:** [https://truetempheating.com](https://truetempheating.com)  
**Client:** Truetemp Heating LLC (Licensed WA HVAC Contractor `#TRUETHL755NA`, Maple Valley & King County, WA)

A custom-engineered production website built to replace a generic template with a high-craft, interactive digital showroom for a Pacific Northwest residential HVAC contractor.

---

## Highlights & Engineering Decisions

- **Interactive Studio 3D Inverter Heat Pump (Three.js / WebGL):**
  - Custom procedural studio HDRI softbox lighting, brushed metallic roughness/bump textures, and soft contact shadows.
  - Detailed internal geometry: 44-fin instanced aluminum/copper heat exchanger, 5-blade swept axial impeller, variable-speed scroll compressor with accumulator and finned inverter PCB, live chassis OLED display, and custom GLSL laminar airflow ribbons.
  - 4 smooth camera presets (`01 Exterior`, `02 Cutaway`, `03 Copper Core`, `04 Airflow`) with live 3D-projected engineering callout pins and 360-degree drag orbit.
- **Dynamic Thermal Design System (`HEAT` / `COOL`):**
  - Toggling `Heat` or `Cool` on the 3D unit smoothly shifts both the WebGL thermal lighting/airflow and the entire site's CSS custom property accent system between warm brushed bronze and cool arctic slate.
- **Interactive PNW Sizing & Savings Estimator:**
  - Calculates preliminary tonnage, BTU/hr capacity, system tier, and estimated annual savings based on home square footage and existing setup, then pre-fills the free estimate form automatically.
- **Authentic Field Craftsmanship Gallery & Lightbox:**
  - 5-plate showcase of US residential HVAC work (exterior condenser, garage air handler & mastic-sealed plenum, galvanized trunk ductwork, digital manifold diagnostics, and ductless mini-split) with a keyboard-accessible full-screen lightbox.
- **Verified Social Proof & Local SEO:**
  - Native editorial reviews section featuring verified 5.0-star Google customer reviews, Schema.org `HVACBusiness` JSON-LD with `AggregateRating`, OpenGraph metadata, and 301 redirects preserving legacy URLs.
- **Zero-Cost Production Lead Delivery:**
  - Dual-path form submission via **Web3Forms** (instant email delivery with `Reply-To` and honeypot spam protection) plus parallel **Netlify Forms** archival backup.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 6
- **Styling & Motion:** Tailwind CSS v4, Framer Motion
- **3D / Shaders:** Three.js (PBR `MeshPhysicalMaterial`, `InstancedMesh`, custom GLSL `ShaderMaterial`)
- **Hosting & DNS:** Netlify Edge, Netlify DNS, Let's Encrypt HTTPS, Web3Forms

---

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
