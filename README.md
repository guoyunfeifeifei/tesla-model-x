# Tesla Model X Plaid: Procedural Exploded View

[Live site (English)](https://guoyunfeifeifei.github.io/tesla-model-x/) · [Chinese edition](https://guoyunfeifeifei.github.io/tesla-model-x/zh/) · [Annotated exploded plate](https://guoyunfeifeifei.github.io/tesla-model-x/plate.html)

![Tesla Model X Plaid assembled view](renders/hero_assembled.jpg)

A 2023 Tesla Model X Plaid rebuilt as a 588-part interactive 3D assembly. The model covers the body, falcon wing doors, six-seat cabin, tri-motor drive units, air suspension, brakes, thermal system, and a 100 kWh-class battery pack with 7,920 individually modelled 18650 cells.

The geometry is generated with Bob-Pipe scripts and anchored to official dimensions and public teardown data. This is an independent study model, not Tesla CAD.

## Open the viewer

The live English edition is the site root. The Chinese edition is available at `/zh/`, with a language switch in the top right corner of both viewers.

| Page | URL | Notes |
|---|---|---|
| 3D viewer (English) | https://guoyunfeifeifei.github.io/tesla-model-x/ | Default edition |
| 3D viewer (Chinese) | https://guoyunfeifeifei.github.io/tesla-model-x/zh/ | Preserved Chinese edition |
| Exploded plate (English) | https://guoyunfeifeifei.github.io/tesla-model-x/plate.html | 13 callouts, 2560 x 1440 |
| Exploded plate (Chinese) | https://guoyunfeifeifei.github.io/tesla-model-x/zh/plate.html | Chinese callouts |

Viewer controls:
- Drag the Disassembly slider from 0 to 100%, or use the presets: Assembled, Exploded, Front, Chassis, Battery, Cabin.
- Toggle six structure layers: exterior, doors and falcon wings, cabin, battery, powertrain and chassis, wheels and brakes.
- Click any part to see its group, material, explode vector, and description. Hover shows a bounding box.
- Search the parts library by name, group, material, or keyword. Selecting a result focuses the camera and, for hidden systems, opens the assembly to 86% so the part is visible.
- Keys: `E` toggles explode and collapse, `L` toggles callouts, `R` toggles auto-rotate, `Esc` clears the selection.

## What the model contains

| Metric | Value |
|---|---:|
| Named parts (glTF mesh nodes) | 588 |
| Structure layers / groups | 6 / 33 |
| Triangles (assembled / exploded render) | 789,082 / 789,080 |
| Battery cells | 7,920 (5 modules, 22 rows x 72 parallel, 18650 format) |
| Drive motors | 3 (one front, two rear, 1,020 hp combined) |
| Wheels and tyres | 4 x 22-inch Turbine, front 265/35 R22, rear 285/35 R22 |
| Watertight check | 588 / 588 pass in assembled and exploded states |
| Model file | 66.8 MB GLB |

Key systems:
- **Body and closures**: 26 mm hollow body shell with real cut-outs for the frunk, doors, falcon wing apertures, and roof panels. Separate hood, front and rear fascias, front doors, falcon lower doors, upper falcon doors, liftgate, spoiler, glass, lights, mirrors, wipers, arch trims, and charge port.
- **Falcon wing doors**: double-articulating upper and lower doors, primary and secondary hinges, two 7-turn torsion springs and two electro-mechanical struts per side, latch, switch, and wiring harness.
- **Battery pack**: 5 modules x 1,584 cells = 7,920 cylindrical cell meshes. Each module has a polymer frame, 22 busbars, a serpentine cooling ribbon, a sense harness, and orange terminals. The pack adds a tray, cast separators, extruded cooling plate, seal, cover, 20 cover bolts, 20 tray bolts, BMS, capacitors, contactors, pyrofuse, busbars, and HV cables.
- **Tri-motor drive**: each unit is split into 17 named parts, including motor housing, stator core, copper windings, carbon-sleeved rotor, bearings, through-bolts, inverter housing, PCB, capacitors, busbars, lid, gearbox, sliding cover, gearset, output flange, oil pump, and heat exchanger. Three halfshafts, a front jackshaft, and CV boots complete the driveline.
- **Chassis**: front and rear subframes with hydraulic bushings and mounting bolts, double-wishbone front suspension, five-link rear suspension, air springs, adaptive dampers, anti-roll bars, EPS rack, tie rods, and underbody shields.
- **Cabin**: six seats in 2+2+2 layout, walnut dashboard, 12.3-inch cluster, 17-inch tilting touchscreen, yoke, front and second-row consoles, rear 8-inch screen, door trim cards, carpet, mats, seat belts, visors, mirror, and lighting.
- **Wheels and brakes**: ten-blade Turbine wheel, four tread grooves, 128 lateral sipes, five 21 mm M14 lug nuts, valve stem, centre cap, cross-drilled two-piece rotor with 32 vanes, red caliper, pads, braided hose, and bleeder. Front rotor 395 x 32 mm, rear 365 x 28 mm.

## Accuracy and limits

This is a display and study model. It is not a substitute for Tesla service information or engineering CAD.

What matches public data:
- Overall size 5,057 x 1,999 x 1,680 mm, wheelbase 2,965 mm, front and rear overhangs, front and rear tracks, and 22-inch wheel and tyre sizes.
- Brake rotor diameters, four-piston front calipers, single-piston rear calipers, battery cell count and 110s72p topology, Plaid tri-motor layout, 7.56:1 final drive, carbon-sleeved rotors, six-seat cabin, 17-inch centre screen, and double-hinge falcon door layout.
- Public torque figures are quoted in the documentation only. Geometry carries no torque or tolerance data.

What is approximate:
- Exterior curves, lamp shapes, fascia details, and panel gaps are fitted by eye from open photos, public blueprints, and teardown images. Expect visible differences from a real Model X, especially around the nose, A-pillars, and tailgate edges.
- Internal packaging is arranged to match the known architecture, not measured positions. Some units are shifted slightly for a readable exploded view.
- A production car has thousands of clips, fasteners, seals, connectors, and stamped ribs that are not in public references. This model represents them with 250 threaded fastener definitions (more when repeated by radial patterns), grouped hardware, and structural simplifications. It does not contain every factory screw.
- The model does not carry material grades, tolerances, weld or adhesive schedules, or crash safety data. Do not use it for manufacturing, repair, certification, or commercial copying.

Tesla, Model X, and Plaid are trademarks of Tesla, Inc. This project is unofficial and not affiliated with Tesla.

## Repository layout

```
index.html                 English 3D viewer
app.js                     English viewer logic and part metadata
style.css                  Shared viewer styles
plate.html                 English annotated exploded plate
zh/                        Chinese viewer and plate
assets/
  model.glb                Assembled GLB, 588 parts
  manifest.json            Part list with explode vectors and descriptions
  exploded_diagram_en.png  English plate, 2560 x 1440
  exploded_diagram_zh.png  Chinese plate, 2560 x 1440
vendor/                    Three.js r187 modules
fonts/                     Barlow and Barlow Condensed (SIL OFL)
renders/                   Web-optimized stills used by this README
docs/research.md           Sources, specs, and reconstruction notes (English)
docs/research.zh-CN.md     Chinese research notes
docs/verification.md       Checks and test results (English)
docs/verification.zh-CN.md Chinese verification log
CREDITS.md                 Wikimedia Commons image credits
```

## Rebuild and verification

The Pages site is static. To preview locally:

```bash
python -m http.server 8080
# open http://localhost:8080/
```

Verification summary:
- Bob `eval --json`: 588 parts, 0 non-watertight parts in assembled and exploded states.
- Manifest and GLB: 588 names in each, zero missing, zero extra.
- Battery module: 1,584 cell positions per module, 7,920 total.
- English viewer: zero CJK characters in the rendered interface, no horizontal overflow at 1680 x 950, 0 page errors.
- GitHub Pages: English at `/`, Chinese at `/zh/`, plates at `/plate.html` and `/zh/plate.html`.

Full details and sources are in [docs/research.md](docs/research.md).
