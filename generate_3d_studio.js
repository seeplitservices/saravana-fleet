const fs = require('fs');
const path = require('path');
const { pageWrapper } = require('./page_template');

const studioContent = `
<!-- PAGE BANNER -->
<section class="page-banner">
  <div class="container">
    <div class="breadcrumbs">
      <a href="index.html">Home</a> <span>/</span> <span>3D Panel Studio</span>
    </div>
    <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 8px;">
      <span class="badge-tag badge-tag-red" style="margin: 0;"><i data-lucide="box" style="width:14px;height:14px"></i> Interactive 3D Engineering Inspection</span>
      <span class="pill-badge pill-badge-blue">ABB ArTu K Modular Switchboard</span>
    </div>
    <h1 class="banner-heading">3D PANEL ENGINEERING STUDIO</h1>
    <p class="banner-lead">
      Inspect our ABB ArTu K and custom-engineered LT Switchboard in full 3D. Explore the outside enclosure, inside Form 4b compartments, top roof cable entries, bottom plinth, and real engineering dimensions.
    </p>
  </div>
</section>

<!-- MAIN 3D WORKSPACE SECTION -->
<section class="section-padding" style="background: #F8FAFC;">
  <div class="container">
    
    <!-- 3D TOOLBAR & CAMERA PRESETS -->
    <div style="background: #FFFFFF; border: 2px solid var(--border-color); border-radius: var(--radius-md); padding: 16px 20px; margin-bottom: 24px; box-shadow: var(--shadow-sm); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px;">
      
      <!-- Camera Angle Presets -->
      <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
        <span style="font-size: 0.8125rem; font-weight: 700; color: var(--brand-blue-dark); text-transform: uppercase; margin-right: 4px;">Camera View:</span>
        <button class="btn btn-outline-blue" id="cam-front" style="min-height: 36px; padding: 5px 11px; font-size: 0.8rem;">
          <i data-lucide="square" style="width:13px;height:13px"></i> Front
        </button>
        <button class="btn btn-outline-blue" id="cam-inside" style="min-height: 36px; padding: 5px 11px; font-size: 0.8rem;">
          <i data-lucide="door-open" style="width:13px;height:13px"></i> Inside
        </button>
        <button class="btn btn-outline-blue" id="cam-top" style="min-height: 36px; padding: 5px 11px; font-size: 0.8rem;">
          <i data-lucide="arrow-up" style="width:13px;height:13px"></i> Top
        </button>
        <button class="btn btn-outline-blue" id="cam-bottom" style="min-height: 36px; padding: 5px 11px; font-size: 0.8rem;">
          <i data-lucide="arrow-down" style="width:13px;height:13px"></i> Bottom
        </button>
        <button class="btn btn-outline-blue" id="cam-iso" style="min-height: 36px; padding: 5px 11px; font-size: 0.8rem;">
          <i data-lucide="rotate-3d" style="width:13px;height:13px"></i> Isometric
        </button>
        <button class="btn btn-outline-blue" id="cam-side" style="min-height: 36px; padding: 5px 11px; font-size: 0.8rem;">
          <i data-lucide="sidebar" style="width:13px;height:13px"></i> Side
        </button>
      </div>

      <!-- State Actions -->
      <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
        <button class="btn btn-red" id="toggle-doors-btn" style="min-height: 36px; padding: 5px 13px; font-size: 0.8rem;">
          <i data-lucide="door-open" style="width:13px;height:13px"></i>
          <span id="door-status-text">Toggle Doors</span>
        </button>
        <button class="btn btn-blue" id="toggle-power-btn" style="min-height: 36px; padding: 5px 13px; font-size: 0.8rem;">
          <i data-lucide="zap" style="width:13px;height:13px"></i>
          <span id="power-status-text">Power Flow</span>
        </button>
        <button class="btn btn-outline-blue" id="toggle-dims-btn" style="min-height: 36px; padding: 5px 11px; font-size: 0.8rem;">
          <i data-lucide="ruler" style="width:13px;height:13px"></i>
          <span>Dimensions</span>
        </button>
        <button class="btn btn-outline-blue" id="reset-3d-btn" style="min-height: 36px; padding: 5px 11px; font-size: 0.8rem;">
          <i data-lucide="refresh-cw" style="width:13px;height:13px"></i>
          <span>Reset</span>
        </button>
      </div>
    </div>

    <!-- 3D VIEWPORT & HUD -->
    <div style="position: relative; width: 100%; height: 600px; background: #0A192F; border: 2px solid var(--border-color); border-radius: var(--radius-lg); overflow: hidden; box-shadow: var(--shadow-xl); margin-bottom: 32px;">
      
      <!-- HUD Top Bar -->
      <div style="position: absolute; top: 16px; left: 16px; right: 16px; display: flex; justify-content: space-between; align-items: center; z-index: 10; pointer-events: none;">
        <div style="background: rgba(10, 25, 47, 0.85); border: 1px solid rgba(0, 138, 168, 0.4); padding: 8px 16px; border-radius: 4px; backdrop-filter: blur(6px); color: #E0F7FA; font-family: var(--font-mono); font-size: 0.8rem; display: flex; align-items: center; gap: 8px;">
          <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#008AA8;"></span>
          <span>ABB ArTu K Switchboard • Model SE-4000</span>
        </div>

        <div style="background: rgba(10, 25, 47, 0.85); border: 1px solid rgba(227, 27, 35, 0.4); padding: 8px 16px; border-radius: 4px; backdrop-filter: blur(6px); color: #FEE2E2; font-family: var(--font-mono); font-size: 0.8rem;" id="hud-door-label">
          DOORS: CLOSED (OUTSIDE VIEW)
        </div>
      </div>

      <!-- Three.js Canvas Container -->
      <div id="studio-webgl-canvas" style="width: 100%; height: 100%; cursor: grab;"></div>

      <!-- Controls Hint -->
      <div style="position: absolute; bottom: 14px; left: 50%; transform: translateX(-50%); background: rgba(10, 25, 47, 0.8); border: 1px solid rgba(255, 255, 255, 0.15); color: #CBD5E1; font-family: var(--font-mono); font-size: 0.75rem; padding: 6px 16px; border-radius: 20px; pointer-events: none;">
        <i data-lucide="mouse-pointer" style="width:12px;height:12px;display:inline;vertical-align:middle;margin-right:4px;"></i>
        Left Click: Rotate • Scroll: Zoom • Right Click: Pan • Click Camera Buttons Above
      </div>
    </div>

    <!-- ENGINEERING DIMENSIONS & SPECIFICATION CALLOUTS -->
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px; margin-bottom: 40px;">
      <div class="white-card" style="padding: 20px; border-left: 4px solid var(--brand-red);">
        <b style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--brand-red); text-transform: uppercase;">Overall Height</b>
        <div style="font-family: var(--font-heading); font-size: 1.8rem; font-weight: 800; color: var(--brand-blue-dark); margin: 4px 0;">2,200 mm</div>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0;">2,100 mm cubicle body + 100 mm reinforced steel base plinth.</p>
      </div>

      <div class="white-card" style="padding: 20px; border-left: 4px solid var(--brand-blue);">
        <b style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--brand-blue); text-transform: uppercase;">Overall Width</b>
        <div style="font-family: var(--font-heading); font-size: 1.8rem; font-weight: 800; color: var(--brand-blue-dark); margin: 4px 0;">2,400 mm</div>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0;">3 bays × 800 mm modular column lineup (Incomer + Coupler + Outgoing).</p>
      </div>

      <div class="white-card" style="padding: 20px; border-left: 4px solid var(--brand-teal);">
        <b style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--brand-teal); text-transform: uppercase;">Enclosure Depth</b>
        <div style="font-family: var(--font-heading); font-size: 1.8rem; font-weight: 800; color: var(--brand-blue-dark); margin: 4px 0;">800 / 1000 mm</div>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0;">Spacious rear access cable termination alley with cable clamping rails.</p>
      </div>

      <div class="white-card" style="padding: 20px; border-left: 4px solid var(--accent-gold);">
        <b style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--accent-gold); text-transform: uppercase;">Busbar Rating</b>
        <div style="font-family: var(--font-heading); font-size: 1.8rem; font-weight: 800; color: var(--brand-blue-dark); margin: 4px 0;">Up to 6300A</div>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0;">Electrolytic Copper E91E Grade, 50kA/65kA 1-second short circuit withstand.</p>
      </div>
    </div>

    <!-- TECHNICAL SPECIFICATION DETAILS & ABB ARTU K ARCHITECTURE -->
    <div style="background: #FFFFFF; border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: clamp(24px, 4vw, 40px); box-shadow: var(--shadow-sm); margin-bottom: 40px;">
      <h3 style="font-size: 1.8rem; color: var(--brand-blue-dark); margin-bottom: 16px;">
        ABB ArTu K Low Voltage Switchboard Architecture
      </h3>
      <p style="color: var(--text-body); margin-bottom: 24px; max-width: 800px;">
        As an authorized ABB ArTu K licence partner, SEEPL manufactures low-voltage switchboards complying strictly with IEC 61439-1 & 2 standards. The ArTu K modular assembly provides segregation up to Form 4b, high mechanical rigidity, and full thermal dissipation.
      </p>

      <table class="specs-table">
        <thead>
          <tr>
            <th>Technical Characteristic</th>
            <th>Specification Value</th>
            <th>Standards & Compliance</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Rated Operational Voltage (Ue)</b></td>
            <td>Up to 690 V AC, 50/60 Hz</td>
            <td>IEC 61439-1, IS 8623</td>
          </tr>
          <tr>
            <td><b>Rated Insulation Voltage (Ui)</b></td>
            <td>1000 V AC</td>
            <td>IEC 61439-1</td>
          </tr>
          <tr>
            <td><b>Rated Current (In)</b></td>
            <td>Main Busbars up to 6300A (Electrolytic Copper)</td>
            <td>Type-tested to IEC 61439-2</td>
          </tr>
          <tr>
            <td><b>Short-Time Withstand (Icw)</b></td>
            <td>Up to 65 kA for 1.0 second / 105 kA Peak</td>
            <td>Short circuit withstand verified</td>
          </tr>
          <tr>
            <td><b>Form of Separation</b></td>
            <td>Form 1, Form 2b, Form 3b, and <b>Form 4b</b></td>
            <td>BS EN 61439-2 / IEC 61439-2</td>
          </tr>
          <tr>
            <td><b>Degree of Protection (IP Code)</b></td>
            <td>IP31, IP42, IP54 and IP55 (Outdoor option)</td>
            <td>IEC 60529</td>
          </tr>
          <tr>
            <td><b>Enclosure Sheet Material</b></td>
            <td>2.0 mm / 1.6 mm CRCA Steel with 9-tank powder coating</td>
            <td>RAL 7035 (Light Grey) / Structure Finish</td>
          </tr>
          <tr>
            <td><b>Breaker Integration</b></td>
            <td>ABB Emax 2 Air Circuit Breakers & Tmax XT MCCBs</td>
            <td>Microprocessor trip units (Ekip)</td>
          </tr>
        </tbody>
      </table>

      <!-- ABB ArTu K Partner Certificate and Details -->
      <div style="display: grid; grid-template-columns: 1fr 1.5fr; gap: 32px; align-items: center; margin-top: 32px; padding-top: 32px; border-top: 1px solid var(--border-color);">
        <div>
          <img src="assets/b4569fd2bfbd0c655c0ffaf6ffabd8ed.jpg" alt="ABB ArTu K Licence Certificate" style="width: 100%; border-radius: var(--radius-sm); border: 1px solid var(--border-color); box-shadow: var(--shadow-md);">
        </div>
        <div>
          <span class="badge-tag badge-tag-red">Certified Licence Partner</span>
          <h4 style="font-size: 1.5rem; color: var(--brand-blue-dark); margin-bottom: 12px;">Official ABB Partnership (Valid to Dec 31, 2027)</h4>
          <p style="color: var(--text-body); line-height: 1.65; margin-bottom: 16px;">
            Saravanan Electricals & Engineering Pvt. Ltd. holds the authorized licence from ABB to manufacture, promote, integrate, and sell ArTu K low-voltage switchboards. Every board undergoes strict quality control protocols in accordance with ABB guidelines.
          </p>
          <div style="display: flex; gap: 12px;">
            <a href="estimator.html" class="btn btn-red">Order ABB ArTu K Panels</a>
            <a href="contact.html" class="btn btn-outline-blue">Consult Our Chief Engineer</a>
          </div>
        </div>
      </div>
    </div>

  </div>
</section>

<!-- THREE.JS ENGINE FOR MULTI-ANGLE 3D SWITCHBOARD WITH DIMENSIONS -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js"></script>

<script>
(function() {
  const container = document.getElementById('studio-webgl-canvas');
  if (!container || typeof THREE === 'undefined') return;

  const w = container.clientWidth || 800;
  const h = container.clientHeight || 600;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0c1e36);

  const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
  camera.position.set(0, 1.2, 5.2);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  container.appendChild(renderer.domElement);

  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.maxDistance = 12;
  controls.minDistance = 2;

  // Studio Lights
  const ambLight = new THREE.AmbientLight(0xffffff, 0.85);
  scene.add(ambLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.1);
  keyLight.position.set(5, 8, 6);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xe0f2fe, 0.6);
  fillLight.position.set(-5, 4, -4);
  scene.add(fillLight);

  const amberLight = new THREE.PointLight(0xf59e0b, 1.0, 10);
  amberLight.position.set(-2, 1, 3);
  scene.add(amberLight);

  const cyanLight = new THREE.PointLight(0x008aa8, 1.0, 10);
  cyanLight.position.set(2, 2, 2);
  scene.add(cyanLight);

  // Floor Grid
  const grid = new THREE.GridHelper(12, 24, 0x008aa8, 0x1e3a5f);
  grid.position.y = -1.45;
  scene.add(grid);

  // Model Groups
  const switchboard = new THREE.Group();
  const doorsGroup = new THREE.Group();
  const busbarGroup = new THREE.Group();
  const breakersGroup = new THREE.Group();
  const dimensionGroup = new THREE.Group();

  // Materials
  const metalBodyMat = new THREE.MeshStandardMaterial({
    color: 0xd1d5db, // RAL 7035 Light Grey
    metalness: 0.35,
    roughness: 0.4
  });

  const frameMat = new THREE.MeshStandardMaterial({
    color: 0x1f2937,
    metalness: 0.7,
    roughness: 0.3
  });

  const doorMat = new THREE.MeshStandardMaterial({
    color: 0x0a3b88, // SEEPL Royal Navy Accent
    metalness: 0.4,
    roughness: 0.35
  });

  const busbarMats = {
    R: new THREE.MeshStandardMaterial({ color: 0xdc2626, metalness: 0.8, roughness: 0.2 }), // Red
    Y: new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.8, roughness: 0.2 }), // Yellow
    B: new THREE.MeshStandardMaterial({ color: 0x2563eb, metalness: 0.8, roughness: 0.2 }), // Blue
    N: new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.8, roughness: 0.2 }), // Black Neutral
    E: new THREE.MeshStandardMaterial({ color: 0x16a34a, metalness: 0.8, roughness: 0.2 })  // Green Earth
  };

  const glowBusbarMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });

  const cubicleW = 0.95;
  const cubicleH = 2.4;
  const cubicleD = 0.85;

  // 3 Cubicle Columns (Incomer, Bus Coupler, Outgoing Feeders)
  for (let i = -1; i <= 1; i++) {
    const colX = i * cubicleW;

    // Body
    const bodyGeo = new THREE.BoxGeometry(cubicleW - 0.03, cubicleH, cubicleD);
    const body = new THREE.Mesh(bodyGeo, metalBodyMat);
    body.position.set(colX, 0, 0);
    switchboard.add(body);

    // Bottom Base Plinth (100mm)
    const plinthGeo = new THREE.BoxGeometry(cubicleW, 0.12, cubicleD + 0.04);
    const plinth = new THREE.Mesh(plinthGeo, frameMat);
    plinth.position.set(colX, -cubicleH / 2 - 0.06, 0);
    switchboard.add(plinth);

    // Top Roof Ventilation Louvers
    const roofGeo = new THREE.BoxGeometry(cubicleW - 0.08, 0.04, cubicleD - 0.08);
    const roof = new THREE.Mesh(roofGeo, frameMat);
    roof.position.set(colX, cubicleH / 2 + 0.02, 0);
    switchboard.add(roof);

    // Front Door with Handle & Polycarbonate Inspection Window
    const doorPivot = new THREE.Group();
    doorPivot.position.set(colX - cubicleW / 2 + 0.02, 0, cubicleD / 2 + 0.01);

    const doorGeo = new THREE.BoxGeometry(cubicleW - 0.05, cubicleH - 0.08, 0.03);
    const door = new THREE.Mesh(doorGeo, doorMat);
    door.position.set(cubicleW / 2 - 0.025, 0, 0);
    doorPivot.add(door);

    // Door Meter Display (ABB M4M)
    const meterGeo = new THREE.BoxGeometry(0.28, 0.2, 0.02);
    const meterMat = new THREE.MeshBasicMaterial({ color: 0x0ea5e9 });
    const meter = new THREE.Mesh(meterGeo, meterMat);
    meter.position.set(cubicleW / 2 - 0.025, 0.6, 0.02);
    doorPivot.add(meter);

    // Door Rotary Handle
    const handleGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.12);
    const handle = new THREE.Mesh(handleGeo, frameMat);
    handle.position.set(cubicleW - 0.1, 0, 0.03);
    doorPivot.add(handle);

    doorsGroup.add(doorPivot);

    // Internal Air Circuit Breakers (Inside Cubicle)
    const acbGeo = new THREE.BoxGeometry(0.65, 0.72, 0.45);
    const acbMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5, roughness: 0.4 });
    const acb = new THREE.Mesh(acbGeo, acbMat);
    acb.position.set(colX, 0.08, 0.05);
    breakersGroup.add(acb);

    // Lower Outgoing Tier (Form 4b Compartment)
    const tierGeo = new THREE.BoxGeometry(0.65, 0.5, 0.4);
    const tier = new THREE.Mesh(tierGeo, acbMat);
    tier.position.set(colX, -0.65, 0.05);
    breakersGroup.add(tier);
  }

  // Top Busbar Chamber (Color Coded Phase Bars: R, Y, B, N)
  const phases = ['R', 'Y', 'B', 'N'];
  for (let b = 0; b < phases.length; b++) {
    const barGeo = new THREE.BoxGeometry(cubicleW * 3.05, 0.06, 0.025);
    const bar = new THREE.Mesh(barGeo, busbarMats[phases[b]]);
    bar.position.set(0, 0.96 - b * 0.1, 0.12);
    busbarGroup.add(bar);
  }

  // Bottom Earth Busbar (Green/Yellow)
  const earthBarGeo = new THREE.BoxGeometry(cubicleW * 3.05, 0.05, 0.02);
  const earthBar = new THREE.Mesh(earthBarGeo, busbarMats.E);
  earthBar.position.set(0, -cubicleH / 2 + 0.08, 0.15);
  busbarGroup.add(earthBar);

  switchboard.add(busbarGroup);
  switchboard.add(breakersGroup);
  switchboard.add(doorsGroup);
  scene.add(switchboard);

  // Dimension Lines (Visual 3D lines)
  const lineMat = new THREE.LineBasicMaterial({ color: 0xe31b23, linewidth: 2 });
  
  // Height Dimension Line (Vertical)
  const hPoints = [new THREE.Vector3(-1.7, -cubicleH/2 - 0.06, 0), new THREE.Vector3(-1.7, cubicleH/2 + 0.02, 0)];
  const hGeo = new THREE.BufferGeometry().setFromPoints(hPoints);
  dimensionGroup.add(new THREE.Line(hGeo, lineMat));

  // Width Dimension Line (Horizontal)
  const wPoints = [new THREE.Vector3(-cubicleW*1.5, cubicleH/2 + 0.25, 0), new THREE.Vector3(cubicleW*1.5, cubicleH/2 + 0.25, 0)];
  const wGeo = new THREE.BufferGeometry().setFromPoints(wPoints);
  dimensionGroup.add(new THREE.Line(wGeo, lineMat));

  scene.add(dimensionGroup);

  // Interaction State
  let doorsOpen = false;
  let powerFlow = false;
  let dimsVisible = true;

  const toggleDoorsBtn = document.getElementById('toggle-doors-btn');
  const doorStatusText = document.getElementById('door-status-text');
  const hudDoorLabel = document.getElementById('hud-door-label');
  const togglePowerBtn = document.getElementById('toggle-power-btn');
  const powerStatusText = document.getElementById('power-status-text');
  const toggleDimsBtn = document.getElementById('toggle-dims-btn');
  const resetBtn = document.getElementById('reset-3d-btn');

  toggleDoorsBtn?.addEventListener('click', () => {
    doorsOpen = !doorsOpen;
    doorStatusText.textContent = doorsOpen ? 'Close Enclosure Doors' : 'Open Enclosure Doors';
    hudDoorLabel.textContent = doorsOpen ? 'DOORS: OPEN (INTERNALS VISIBLE)' : 'DOORS: CLOSED (OUTSIDE VIEW)';
  });

  togglePowerBtn?.addEventListener('click', () => {
    powerFlow = !powerFlow;
    powerStatusText.textContent = powerFlow ? 'Stop Power Flow' : 'Animate Power Flow';
    busbarGroup.children.forEach(bar => {
      bar.material = powerFlow ? glowBusbarMat : (busbarMats[bar.phaseName] || busbarMats.R);
    });
  });

  toggleDimsBtn?.addEventListener('click', () => {
    dimsVisible = !dimsVisible;
    dimensionGroup.visible = dimsVisible;
    toggleDimsBtn.querySelector('span').textContent = dimsVisible ? 'Dimensions On' : 'Dimensions Off';
  });

  resetBtn?.addEventListener('click', () => {
    camera.position.set(0, 1.2, 5.2);
    controls.target.set(0, 0, 0);
    doorsOpen = false;
    doorStatusText.textContent = 'Open Enclosure Doors';
    hudDoorLabel.textContent = 'DOORS: CLOSED (OUTSIDE VIEW)';
  });

  // Camera Presets Buttons
  document.getElementById('cam-front')?.addEventListener('click', () => {
    camera.position.set(0, 0.2, 4.8);
    controls.target.set(0, 0, 0);
  });

  document.getElementById('cam-inside')?.addEventListener('click', () => {
    doorsOpen = true;
    doorStatusText.textContent = 'Close Enclosure Doors';
    hudDoorLabel.textContent = 'DOORS: OPEN (INTERNALS VISIBLE)';
    camera.position.set(0, 0.1, 3.2);
    controls.target.set(0, 0, 0);
  });

  document.getElementById('cam-top')?.addEventListener('click', () => {
    camera.position.set(0, 5.5, 0.1);
    controls.target.set(0, 0, 0);
  });

  document.getElementById('cam-bottom')?.addEventListener('click', () => {
    camera.position.set(0, -4.2, 2.2);
    controls.target.set(0, -0.5, 0);
  });

  document.getElementById('cam-iso')?.addEventListener('click', () => {
    camera.position.set(3.8, 2.2, 4.2);
    controls.target.set(0, 0, 0);
  });

  document.getElementById('cam-side')?.addEventListener('click', () => {
    camera.position.set(4.8, 0.2, 0);
    controls.target.set(0, 0, 0);
  });

  // Animation Loop
  function animate() {
    requestAnimationFrame(animate);

    // Smooth door swinging
    doorsGroup.children.forEach(pivot => {
      const targetAngle = doorsOpen ? -Math.PI / 1.65 : 0;
      pivot.rotation.y += (targetAngle - pivot.rotation.y) * 0.08;
    });

    if (powerFlow) {
      const t = Date.now() * 0.005;
      amberLight.intensity = 1.0 + Math.sin(t) * 0.8;
      cyanLight.intensity = 1.2 + Math.cos(t) * 0.7;
    }

    controls.update();
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    const nw = container.clientWidth;
    const nh = container.clientHeight;
    camera.aspect = nw / nh;
    camera.updateProjectionMatrix();
    renderer.setSize(nw, nh);
  });
})();
</script>
`;

writePage('3d-panel-studio.html', pageWrapper('3d-studio', '3D Panel Engineering Studio', 'Interactive 3D Switchboard Explorer with Inside, Outside, Top, Bottom Views and Dimensions', studioContent));

console.log('3d-panel-studio.html created successfully.');
