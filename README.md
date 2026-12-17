# Truetemp Heating LLC

Architectural website for **Truetemp Heating LLC** (Maple Valley, WA) built with React, TypeScript, Tailwind CSS v4, Framer Motion, and Three.js (WebGL).

## Features

- **Interactive 3D Inverter Heat Pump (Three.js / WebGL):** Studio PBR lighting, brushed metallic textures, 44-fin aluminum/copper heat exchanger, variable-speed scroll compressor, GLSL laminar airflow ribbons, live chassis OLED display, 4 cinematic camera presets (`Exterior`, `Cutaway`, `Copper Core`, `Airflow`), live 3D engineering callouts, and `Heat / Cool` + setpoint controls.
- **Interactive PNW Sizing & Savings Estimator:** Calculates preliminary tonnage, BTU/hr capacity, system tier, and estimated annual savings, then passes the configuration directly into the booking form.
- **Editorial Service Showcase:** Full-spectrum HVAC disciplines (`Heat Pump Installation`, `Air Conditioning`, `Ductwork & Indoor Air Quality`, `Diagnostics & Repair`, `Preventative Maintenance`) with unique architectural photography and specs.
- **Netlify-Ready Out of the Box:** Pre-configured `netlify.toml` (build settings, legacy URL 301 redirects for `/home` and `/contact-us`, SPA fallback, security & cache headers) and **Netlify Forms** static skeletons (`public/__forms.html`) with honeypot spam protection.
- **Local SEO:** Includes `HVACBusiness` Schema.org JSON-LD and OpenGraph metadata.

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

## Deploying to Netlify

1. Log in to [Netlify](https://app.netlify.com) and click **Add new project** -> **Import an existing project** -> **GitHub**.
2. Select this repository. Netlify will automatically read `netlify.toml` (`npm run build`, publish directory `dist`, Node 22).
3. **Enable Form Submissions:** After the first deploy, open **Project configuration** -> **Forms** -> **Enable form detection**, set up your email notification address, and trigger one **Clear cache and deploy** so Netlify activates `contact-estimate` and `quick-estimate`.
4. Connect your custom domain (`truetempheating.com`) under **Domain management**.
