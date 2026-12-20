# Verification Log

Date: 2026-12-20. Tools: Bob 0.1.9, Python 3.12, Node.js 26, Chromium via Playwright headless.

## 1. Geometry checks (bob eval --json)

| Check | Assembled | Exploded |
|---|---:|---:|
| Named parts | 588 | 588 |
| ok | true | true |
| Parts with watertight = false | 0 | 0 |
| Render triangles, from render log | 789,082 | 789,080 |
| Eval time | about 17 s | about 20 s |

Notes:
- Some grouped hardware (lug nuts, bolt sets, module busbars, loose mats) contains several disconnected solids. Bob reports these as "N separate pieces", but each solid is a closed manifold and the part reports watertight = true. This is expected for grouped hardware.
- Cel count: each of the five battery modules has 1,584 cell positions, 7,920 cells total.

## 2. GLB and manifest consistency

- manifest.json: 588 records, unique names, 33 groups, no empty descriptions.
- tesla_model_x_assembled.glb: 588 mesh nodes and 588 materials. Every manifest name exists in the GLB and every GLB mesh exists in the manifest.
- glTF extensions in use: KHR_materials_clearcoat, KHR_materials_transmission, KHR_materials_ior, KHR_materials_emissive_strength.
- Coordinate mapping: Bob Z-up (x, y, z) becomes glTF Y-up (x, z, -y). The viewer converts explode vectors with the same mapping.

## 3. Viewer checks, Chromium headless with SwiftShader WebGL

| Check | Result |
|---|---|
| English viewer load | 588 parts loaded, 0 page errors |
| English interface text | 0 CJK characters in rendered body text, no horizontal overflow at 1680 x 950 |
| English layer labels | Exterior, Doors and falcon wings, Cabin, Battery, Powertrain and chassis, Wheels and brakes |
| English search "falcon" | 46 / 588 results, first row body_shell |
| Chinese viewer | Original Chinese interface kept, language link to English root |
| Presets | Assembled, Exploded, Front, Chassis, Battery, Cabin switch correctly |
| Part selection and focus | Selecting batt_module_3_cells opens the assembly to 86% and focuses the 1,584-cell module |
| Canvas click | Selects front_bumper_fascia in assembled view |
| Layer counts | Exterior 131, doors and falcon wings 80, cabin 158, battery 49, powertrain and chassis 112, wheels and brakes 58. Total 588. |
| Local resource paths | All viewer assets, fonts, and modules load through relative paths |

## 4. Site deployment checks

| Check | Result |
|---|---|
| Repository visibility | Public |
| Commit identity | noreply address on all commits |
| Privacy scan | No private email, local absolute paths, API keys, or environment files |
| Pages source | main branch, root directory |
| English root page | index.html returns 200 and references relative assets |
| Chinese page | /zh/index.html returns 200, links to English root and Chinese plate |
| Plates | /plate.html and /zh/plate.html return 200 |
| Model asset | /assets/model.glb returns 200 with 66.8 MB content |
| Pages status | built |
