# Tesla Model X Plaid (2023): Research and Reconstruction Notes

This document records the chosen trim, public specifications, structural research, reference images and licenses, and the accuracy limits of the procedural model. Official dimensions anchor the geometry. Shapes and internal packaging are reconstructed from public photos, service manuals, teardown reports, and public line drawings.

## 1. Trim and configuration

| Item | Choice |
|---|---|
| Model and year | Tesla Model X Plaid, 2023 |
| Paint | Stealth Grey metallic |
| Wheels and tyres | 22-inch Turbine in Onyx Black; front 265/35 R22, rear 285/35 R22 |
| Interior | Six seats (2+2+2), white leather with Alcantara inserts, walnut trim, Yoke steering wheel |
| Brakes | Red calipers; front 395 x 32 mm and rear 365 x 28 mm cross-drilled ventilated rotors |
| Battery | 5 modules x 1,584 cells = 7,920 18650-format cells, 110s72p, about 100 kWh, 407 V |
| Drive | Tri-motor AWD: one 250 kW front motor, two rear motors (500 kW combined) with carbon-fibre-wrapped rotors |

The Plaid trim is the most representative Model X for powertrain detail because it combines a front drive unit with two independent rear drive units. The 2021 refresh also introduced the plain gloss-black nose strip, 17-inch landscape centre screen, rear touchscreen, and Yoke wheel.

## 2. Official dimensions and vehicle data

| Parameter | Value | Source |
|---|---|---|
| Length x width (without mirrors) x height | 5,057 x 1,999 x 1,680 mm at medium ride height | Tesla Model X Owner's Manual, Exterior Dimensions |
| Width with mirrors | 2,271 mm | Same |
| Wheelbase | 2,965 mm | Same |
| Front / rear overhang | 988 / 1,104 mm | Same |
| Front / rear track | 1,705 / 1,710 mm | Same |
| Ground clearance (lowest / medium / highest) | 146 / 166 / 206 mm | Same |
| Curb weight (Plaid) | About 2,455 to 2,468 kg (5,412 to 5,441 lb) | EV Specifications, Tesla page (5,434 lb) |
| Drag coefficient | 0.24 Cd | Tesla Model X page |
| 0 to 60 mph / top speed | 2.5 s / 163 mph | Tesla Model X page |
| Combined power | 1,020 hp | Tesla Model X page |
| EPA range (Plaid) | 335 mi (about 311 to 330 mi with 22-inch wheels) | Tesla page, EveryTesla |
| Cargo volume | 94.5 cu ft maximum including frunk | Tesla Model X page |

Model coordinates: +X forward, +Y left, +Z up, ground at Z=0. The body shell spans about ±2.4985 m in X; the fascias, nose emblem, and rear trim bring overall length to 5.057 m. Mirror outer edges sit near ±1.135 m, matching the 2.271 m width with mirrors. Axles follow the 0.988 m front overhang and 2.965 m wheelbase: front X=+1.5405 m, rear X=-1.4245 m. Wheel centres sit at ±0.8525 m front and ±0.855 m rear. Tyre rolling radii are 0.37215 m front and 0.37915 m rear.

## 3. Wheels, tyres, and brakes

| Parameter | Front | Rear | Source |
|---|---|---|---|
| Wheel size | 22 x 9.0J, ET +40 | 22 x 10.0J, ET +35 | Owner's Manual, Unplugged Performance, T Sportline |
| Tyre size | 265/35 R22 102W XL, about 744 mm diameter | 285/35 R22 106W XL, about 758 mm diameter | Owner's Manual, TesRef |
| PCD / centre bore | 5 x 120 / 64.1 mm | 5 x 120 / 64.1 mm | TesRef, T Sportline |
| Lug nuts | 21 mm hex, M14 x 1.50, 129 lb-ft (175 Nm) | Same | Owner's Manual, Unplugged Performance |
| Rotor | 395 x 32 mm ventilated | 365 x 28 mm ventilated | 2021+ Service Manual (Brakes), Owner's Manual |
| Caliper | Four-piston fixed | Single-piston floating with electric park brake | Service Manual (Brakes) |
| Pad thickness, new | 10.5 mm | 8.5 mm | Owner's Manual |
| Tyre pressure | 42 psi (290 kPa) | 42 psi (290 kPa) | Owner's Manual |

Implementation: the wheel uses ten twisted turbine blades lofted from rounded sections, plus a barrel with lips and a centre hub with five lug pockets. Each tyre has four circumferential grooves, 128 lateral sipes in two staggered blocks, sidewall rings, and a rim protector. Every lug nut, valve stem, centre cap, and Tesla T is a named part. Each brake assembly includes two friction rings, 32 cooling vanes, 54 cross-drilled holes, a separate hat, five M14 wheel studs, three countersunk retaining screws, a caliper body with ribs and pad windows, two M12 mounting bolts, four M8 bridge bolts, pads, bleeder, and braided hose. The four corners total 58 named parts (24 wheel parts and 34 brake parts).

## 4. Electric powertrain

### 4.1 Drive units

Tesla and several teardown reports describe the Model X Plaid as a tri-motor system: one 250 kW front motor and two rear motors rated at 500 kW combined. Each rear motor has its own inverter and single-speed reduction gearbox, which enables left and right torque vectoring. Plaid motors are permanent-magnet synchronous reluctance machines with carbon-fibre-wrapped rotors to contain centrifugal loads at high speed. Cooling combines oil and coolant. Final drive is 7.56:1 at both ends for Plaid, compared with 9.04:1 for the rear of the Long Range.

Each drive unit is built from 17 named parts: ribbed motor housing, laminated stator core, copper hairpin windings, carbon-sleeved rotor, shaft and end rings, two bearings, eight through-bolts, inverter housing, orange three-phase connectors, control PCB, six capacitors, copper busbars, removable lid with 20 bolts, ribbed gearbox housing, sliding end cover with eight bolts, 14/36-tooth gearset and differential, output flange with six bolts, oil pump, and heat exchanger. The front unit also has a through-housing jackshaft that drives the right front wheel.

### 4.2 Battery pack

Public teardowns summarized by InsideEVs and Tesla Oracle give this Plaid architecture:

- Five large modules, each with 22 rows x 72 parallel cells = 1,584 cells. Total pack: 7,920 cells in 110s72p.
- About 99 to 100 kWh gross, about 95 kWh usable, 407 V nominal.
- Four cast aluminium separators between the five modules, with integrated coolant routing and harness isolation.
- Panasonic Energy 18650-format NCA cells from Japan, not 4680 or 2170 cells.

The model battery pack (group `battery`, 49 named parts) contains 5 x 1,584 = 7,920 individual cylindrical cell meshes:
- Cell radius 9.0 mm, height 65 mm, pitch 19.2 mm. Each module is a 22 x 72 array of 1,584 cylinders.
- Each module also has a glass-filled polymer frame (base, end plates, side rails, five divider ribs, four lifting lugs), 22 copper-coloured laser-welded busbars with end tabs, voltage and temperature sense harness, serpentine cooling ribbon with four passes, three U-bends and inlet/outlet stubs, orange HV terminal blocks, and end plates.
- Pack level parts: steel skid plate, extruded aluminium tray with cooling plate and ribs, four cast module separators, perimeter mounting flange, 20 M12 mounting bolts, two coolant quick-connects, warning label, compression seal, aluminium cover, cover ribs, two warning labels, and 20 M12 cover bolts.
- The front electronics bay holds the BMS board, sense and isolation chips, two low-voltage connectors, two main contactors, pyrotechnic fuse, copper busbars, two orange HV output cables, and eight inter-module busbar jumpers.

### 4.3 Thermal system

Parts include the front crash beam and two crush boxes (eight bolts), low-temperature and high-voltage radiator cores, four end tanks, four coolant hoses, Octovalve multi-port valve and actuator, supermanifold with three branch pipes, two electric coolant pumps, coolant expansion reservoir with yellow pressure cap, and brake fluid reservoir. They sit in the front bay and become visible in the exploded view when the hood and frunk are removed.

## 5. Chassis and suspension

Owner's Manual technical data: independent double-wishbone front suspension, multi-link rear suspension, air springs with adaptive dampers, front and rear anti-roll bars. Steering is variable-ratio rack-and-pinion with electric assist, 2.33 turns lock to lock, and a turning circle of about 12.3 to 12.4 m.

Model parts:
- Front subframe (box beams, diagonal braces, four 75 mm hydraulic bushings, four M14 bolts) and rear subframe (cast aluminium cradle, cross-braces, drive-unit mounts, four 85 mm bushings, four M14 bolts).
- Front corners: knuckle and hub carrier, upper and lower wishbones with ball joints and bushings, five-convolution air spring, CDC damper, three top-mount nuts, anti-roll bar and two drop links.
- Rear corners: wheel carrier, five links (upper camber, upper toe, lower spring, trailing, lower camber), spring seat pad, air spring and damper, anti-roll bar and links.
- Steering rack, EPS motor and ECU, two tie rods, intermediate shaft with joints, three halfshafts plus the front jackshaft, and ten CV boots.
- Front and rear underbody shields and five rear diffuser strakes.

## 6. Falcon wing doors and body

Tesla service note TN-16-11-002 R1 and reporting by Jalopnik and Teslarati explain the twin-hinge layout:
- The falcon wing door is a double-articulating, two-piece assembly. The upper door (roof glass and side window frame) rotates about a primary hinge at the roof spine. The lower door attaches through secondary hinges at the outer roof rail and swings outward first. Electro-mechanical struts then raise the upper door.
- Each side carries two high-tension torsion springs near the primary hinge and two electro-mechanical struts, one front and one rear. This lets the door open outward and then upward in tight spaces.
- Service torque references include 22 Nm for the latch, 24 to 38 Nm for primary hinge bolts, and related values for secondary hinges.
- Ultrasonic sensors and anti-pinch logic are part of the door system. Lower door part numbers changed between 2015 to 2020 and 2021+ cars, with a retrofit path.

Model treatment:
- The main body is a 26 mm hollow aluminium shell made by lofting sections and subtracting an inner cavity. Front door, rear lower door, falcon side window, falcon roof, hood, and wheelhouse openings are cut with booleans. Closures and outer panels are separate, so removing them in the exploded view reveals the body cavities and door apertures.
- The falcon wing group has 34 named parts: left and right side glass and seals, roof glass with ceramic frit, painted roof rail caps, roof inner lining, window trim, white leather grab handle, primary hinge with two M10 bolts, secondary hinge, front and rear 7-turn helical torsion springs, front and rear electro-mechanical struts, latch, orange harness, and B-pillar switch.
- Front doors add 14 parts: outer skin, seal, glass, inner trim card, white leather insert, armrest and pull, 200 mm speaker with chrome ring, switch pack, release handle, two hinges, and four bolts. Rear lower doors follow the same pattern with their own inner and outer panels.
- Front and rear fascias are thin shells scanned from the body envelope. The front adds four active shutter slats, vertical air curtains and LEDs, six ultrasonic sensors, front camera, and T emblem. The rear adds a full-width gloss-black bar, TESLA wordmark, T emblem, PLAID badge, plate frame, rear camera, active spoiler with two actuators and stop lamp, diffuser with six strakes, reflectors, and sensors.

## 7. Cabin

- Six seats in 2+2+2 layout: two front, two second-row captain chairs with inner armrests, two third-row seats. Each seat has 11 to 17 named parts: cushion, thigh bolster, side bolsters, Alcantara insert, backrest, back insert, hard back shell with map pocket, contrast seam, headrest, two chrome posts, pedestal, rails, motor and screw, four mounting bolts, buckle and red release button, plus armrests where fitted.
- Dashboard: 17-section lofted soft-touch main body, walnut strip, chrome line, ambient light, four vents with eight slats, centre speaker, glovebox seam, 12.3-inch binnacle, bezel, screen, and UI elements.
- 17-inch centre touchscreen: housing, glass, and grouped UI graphics for vehicle visualization, media cards, and dock, tilted 12 degrees toward the cabin.
- Yoke: rounded rectangular tube rim, two thick leather grips, centre hub and airbag cover, three metal spokes, chrome T emblem, two scroll wheels, haptic buttons, steering column, accelerator, and brake pedal.
- Consoles: front body, walnut sliding cover, white leather armrest, two wireless pads, two USB-C ports, two cupholders, rear vents; second-row console with armrest, cupholders, and an 8-inch rear screen with four coloured tiles.
- Door trim 24 parts: inner cards, white leather inserts, armrests and pulls, speakers, switch packs, release handle, rear falcon door switch.
- Cabin trim: carpet, seven mats, acoustic firewall pad, sill plates, seat belts with anchor bolts, rear-view mirror, sun visors, overhead console, ambient strips, and cargo floor.

## 8. Reference images and licenses

Reference photos are stored in `reference/` with metadata in `reference/references.json`. They were downloaded from Wikimedia Commons for proportion and styling study only.

| File | Wikimedia Commons title | Author | License |
|---|---|---|---|
| ref_01.jpg | Tesla Model X Plaid Shadow Grey 01 | Ethan Llamas | CC BY-SA 4.0 |
| ref_02.jpg | Tesla Model X Plaid Shadow Grey 02 | Ethan Llamas | CC BY-SA 4.0 |
| ref_03.jpg | Tesla Model X Plaid Front | Mpelas199 | CC0 |
| ref_04.jpg | Tesla Model X Plaid Front 2 | Mpelas199 | CC0 |
| ref_05.jpg | Tesla Model X Plaid Front 3 | Mpelas199 | CC0 |
| ref_06.jpg | Tesla Model X Plaid Back | Mpelas199 | CC0 |
| ref_07.jpg | Tesla Model X Plaid Interior 2 | Mpelas199 | CC0 |
| ref_08.jpg | Tesla Model X Plaid CCS2 Charger Port | Mpelas199 | CC0 |
| ref_09.jpg | 2023 Tesla Model X Plaid | Calreyn88 | CC0 |
| ref_10.jpg | 2024 Tesla Model X | Calreyn88 | CC BY-SA 4.0 |
| ref_11.jpg | 23 Tesla Model X Plaid | HJUdall | CC0 |
| ref_12.jpg | 2018 Tesla Model X 75D | Calreyn88 | CC BY-SA 4.0 |
| ref_13.jpg | Tesla Model X in Munich | AuHaidhausen | CC BY 4.0 |
| ref_14.jpg | 20260115 154743 Taichung Tesla Model X demo | Saimmx | CC0 |
| ref_15.jpg | Sliding inside the Tesla Model X | Steve Jurvetson | CC BY 2.0 |

Additional references used for proportion and layout only, not redistributed as source files: public preview blueprints from CAD-Blocks and FreeCADFloorplans, the Tesla 2015 to 2020 Model X Parts Guide PDF index, and public blueprint listing pages from Outlines and CadBlock. No reference image is baked into the 3D meshes or textures.

## 9. Main public sources

1. Tesla, Model X product page: https://www.tesla.com/modelx
2. Tesla, Model X Owner's Manual (2021+ PDF): https://www.tesla.com/ownersmanual/modelx/en_us/Owners_Manual.pdf
   Sections: Exterior Dimensions, Wheels and Tires, Brakes, Suspension Specifications, Subsystems.
3. Tesla, 2021+ Model X Service Manual (Palladium), Brakes: https://service.tesla.com/docs/ModelX/ServiceManual/Palladium/en-us/GUID-04BAE2AD-4E18-4F13-8E69-F9A760203F28.html
   Also: Drive Unit - Rear (Plaid), Inverter, Rear Gearbox and Halfshafts, Rear Door Hinge - Primary and Secondary.
4. Tesla, Tech Note TN-16-11-002 R1, Adjusting the Rear Doors (Falcon Wing Doors).
5. Tesla, 2015 to 2020 Model X Service Manual: https://service.tesla.com/docs/ModelX/ServiceManual/en-us/
6. EV Specifications, 2023 Tesla Model X Plaid: https://evspecifications.com/en/model/48a9297
7. TesRef, Model X 22-inch Turbine Wheels and Tires: https://tesref.com/wheel/model-x-22-turbine/
8. Unplugged Performance, Model X and Model X Plaid Wheel and Tire Fitment Guide: https://unpluggedperformance.com/tesla-model-x/wheel-and-tire-guide/
9. InsideEVs, "See Tesla Model S Plaid's New Battery Pack Exposed" (October 2021) and "Tesla Model S Plaid battery module walkthrough with Munro Live" (July 2022).
10. Tesla Oracle, "Tesla has configured Model S Plaid battery pack for speed, Sandy Munro's teardown analysis" (July 3, 2022): five modules x 1,584 cells = 7,920 cells, 110s72p, about 99 kWh.
11. InsideEVs, "See The Tesla Plaid's Dual-Motor Rear Drive Unit" (October 2021): rear subframe with two motors, two inverters, and carbon-wound rotors.
12. Tesla 2021+ Owner's Manual, Subsystems: PMSRM, carbon-fibre-wrapped rotor, 7.56:1 final drive, 2.33 steering turns, 12.3 m turning circle.
13. InsideEVs, "Let's Take A First Look At The Refreshed Tesla Model X Long Range" (October 2021): exterior changes, Yoke, screens, and cabin.
14. Jalopnik and Teslarati coverage of the falcon wing twin hinge, torsion springs, and electro-mechanical struts (2016).
15. Tesla 2015 to 2020 Model X Parts Guide PDF index (mirrored at t-service.lv): drive units, fastener specifications, and quantities.

## 10. Accuracy limits

This is a procedural engineering-style reconstruction. It is not Tesla CAD, not a point-cloud scan, and not based on supplier drawings. Keep these limits in mind when reading any claim about screw-level detail:

- What matches public data: overall envelope, wheelbase, tracks, tyre diameters, wheel sizes, brake rotor diameters, battery series and parallel counts, screen count, seat layout, and the twin-part falcon door architecture. The scene contains 588 named meshes covering exterior, closures, glass, lamps, wheels, tyres, brakes, suspension, subframes, steering, three drive motors, a battery with 7,920 cell meshes, thermal parts, a six-seat cabin, door trims, belts, harnesses, and many fasteners. Exploded and stepped disassembly views are included in the viewer.
- What does not match the literal claim of every factory screw at hair-level tolerance: a production car has thousands of clips, fasteners, seals, harness branches, and stamping details that public sources do not list. This model uses representative threaded fasteners (hex, flange, countersunk, lug nuts, caliper bolts, battery M12, seat M10, hinge M10) and structural parts to express assembly relationships. It does not reproduce every Tesla part number or every clip. Exterior surfaces and cabin parts are hand-parameterized, so curves around the nose, A-pillars, and tailgate differ visibly from the real car. Internal positions are chosen to match the published architecture and sometimes shifted for a legible exploded view.
- Tolerances and usage: no manufacturing tolerance, material grade, weld or adhesive schedule, crash safety data, or serviceability information is included. Do not use the model for production, repair, safety certification, or commercial copying. Tesla, Model X, and Plaid are trademarks of Tesla, Inc.; the names identify the vehicle being depicted.
- Geometry and rendering: display meshes are built to be closed and watertight, but they are polygon meshes, not NURBS or STEP engineering solids. Files are glTF 2.0 and Bob-Pipe.

If a closer match to factory-level detail is needed, the practical next step is to pick one subsystem, rebuild it from OEM parts diagrams and high-resolution teardown photos, and replace that subsystem inside the current assembly structure.
