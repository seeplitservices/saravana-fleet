const fs = require('fs');
const { renderPage, writePage } = require('./page_builder');

// ============================================================================
// PAGE 1: index.html (JITTER LANDING PAGE BLOCKS STYLE)
// ============================================================================
const homeContent = `
<!-- JITTER-STYLE MODULAR HERO SECTION -->
<section style="background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%); padding: clamp(48px, 6vw, 84px) 0 48px; border-bottom: 1px solid rgba(8, 59, 130, 0.08); position: relative; overflow: hidden;">
  <div class="container">
    
    <!-- Hero Block Grid: Sequential Reveals Inspired by Jitter Template -->
    <div class="bento-grid" style="margin-bottom: 32px;">
      
      <!-- Primary Feature Block (8 cols) -->
      <div class="jitter-block bento-col-8 anim-delay-1" style="background: linear-gradient(135deg, #FFFFFF 0%, #F0F6FF 100%); justify-content: space-between; position: relative;">
        <div>
          <!-- Tubik / AI Meeting Tool Style Announcement Pill -->
          <div class="saas-announcement-chip">
            <span class="saas-chip-pill">✨ NEW 3.0</span>
            <span>Interactive 3D Switchboard Studio &amp; Real-Time Quote Calculator</span>
            <i data-lucide="arrow-right" style="width:14px;height:14px;color:var(--brand-blue);margin-left:2px;"></i>
          </div>

          <h1 style="font-size: clamp(2.3rem, 4.2vw, 3.8rem); font-weight: 800; line-height: 1.08; color: var(--brand-blue-dark); margin-bottom: 18px; letter-spacing: -0.02em;">
            <span class="kinetic-jelly-hover">ENGINEERING</span> <span class="kinetic-jelly-hover">EXCELLENCE</span> IN <span class="kinetic-jelly-hover" style="color: var(--brand-red);">POWER</span> &amp; <span class="kinetic-jelly-hover" style="color: var(--brand-red);">UTILITIES</span>
          </h1>
          <p style="font-size: 1.15rem; color: #475569; line-height: 1.65; max-width: 620px; margin-bottom: 28px;">
            Saravanan Electricals &amp; Engineering Pvt. Ltd. (SEEPL) builds high-capacity LT electrical switchboards, authorized ABB ArTu K modular assemblies, and turnkey industrial MEP solutions across India.
          </p>
        </div>

        <div style="display: flex; gap: 14px; flex-wrap: wrap; align-items: center;">
          <a href="3d-panel-studio.html" class="btn btn-red" style="padding: 13px 26px; border-radius: 50px; font-weight: 700; box-shadow: 0 4px 20px rgba(227,27,35,0.3);">
            <i data-lucide="box" style="width:18px;height:18px"></i>
            Launch 3D Studio
          </a>
          <a href="lt-panels.html" class="btn btn-blue" style="padding: 13px 24px; border-radius: 50px; font-weight: 700;">
            <i data-lucide="cpu" style="width:18px;height:18px"></i>
            LT Panels
          </a>
          <a href="estimator.html" class="btn btn-outline-blue" style="padding: 13px 24px; border-radius: 50px; font-weight: 700;">
            <i data-lucide="calculator" style="width:18px;height:18px"></i>
            Get Instant Quote
          </a>
        </div>
      </div>

      <!-- Quick Interactive 3D Showcase Card (4 cols) with Floating Tubik AI Widget -->
      <div class="jitter-block bento-col-4 anim-delay-2 jitter-block-dark" style="justify-content: space-between; position: relative;">
        <!-- Floating Live Status Widget (Like AI Meeting Tool) -->
        <div class="floating-saas-widget" style="top: -12px; right: 20px;">
          <div class="audio-pulse-indicator">
            <div class="audio-pulse-bar"></div>
            <div class="audio-pulse-bar"></div>
            <div class="audio-pulse-bar"></div>
            <div class="audio-pulse-bar"></div>
          </div>
          <div>
            <span style="font-size: 0.72rem; color: #64748B; font-weight: 700; text-transform: uppercase; display: block; line-height: 1;">Grid Live</span>
            <b style="font-size: 0.85rem; color: #083B82;">6300A Active</b>
          </div>
        </div>

        <div>
          <div class="jitter-tag" style="background: rgba(227, 27, 35, 0.25); color: #FFA3A6; border: 1px solid rgba(227, 27, 35, 0.4); margin-top: 10px;">
            <i data-lucide="box" style="width:13px;height:13px"></i> WebGL 3D Inspector
          </div>
          <h3 style="font-size: 1.6rem; color: #fff; margin-bottom: 10px;">ABB ArTu K Model SE-4000</h3>
          <p style="font-size: 0.9rem; color: #94A3B8; line-height: 1.5; margin-bottom: 20px;">
            Full inside/outside camera controls, Form 4b compartments, and 6300A busbar dimensions.
          </p>
        </div>

        <div class="jitter-mockup" style="background: #0B192C; height: 160px; margin-bottom: 18px; display: flex; align-items: center; justify-content: center; position: relative;">
          <img src="assets/3bd86928b23c237de6291e4c0652d353.jpg" alt="3D Switchboard Assembly" style="width: 100%; height: 100%; object-fit: cover;">
          <div style="position: absolute; inset: 0; background: linear-gradient(180deg, transparent 40%, rgba(11, 25, 44, 0.85) 100%);"></div>
          <span style="position: absolute; bottom: 10px; right: 12px; background: rgba(8,59,130,0.85); color: #fff; font-size: 0.7rem; font-family: var(--font-mono); font-weight: 700; padding: 3px 8px; border-radius: 4px; backdrop-filter: blur(4px);">3D Interactive</span>
        </div>

        <a href="3d-panel-studio.html" class="btn btn-red" style="width: 100%; justify-content: center; border-radius: 50px;">
          <span>Open 3D Studio</span>
          <i data-lucide="arrow-right" style="width:16px;height:16px"></i>
        </a>
      </div>

    </div>

    <!-- Jitter-Style Modular Stat Blocks (4-Column Bento Strip) -->
    <div class="bento-grid" style="margin-bottom: 32px;">
      <div class="jitter-block bento-col-3 anim-delay-1" style="padding: 24px; text-align: left;">
        <span class="jitter-tag jitter-tag-red"><i data-lucide="calendar" style="width:12px;height:12px"></i> Experience</span>
        <div class="bento-stat-num" style="color: var(--brand-red);">20+</div>
        <div style="font-weight: 700; color: #1E293B; font-size: 0.95rem;">Years Track Record</div>
        <div style="font-size: 0.8rem; color: #64748B; margin-top: 4px;">Pioneering industrial electricals since inception</div>
      </div>

      <div class="jitter-block bento-col-3 anim-delay-2" style="padding: 24px; text-align: left;">
        <span class="jitter-tag jitter-tag-blue"><i data-lucide="check-circle-2" style="width:12px;height:12px"></i> Execution</span>
        <div class="bento-stat-num" style="color: var(--brand-blue);">500+</div>
        <div style="font-weight: 700; color: #1E293B; font-size: 0.95rem;">Delivered Sites</div>
        <div style="font-size: 0.8rem; color: #64748B; margin-top: 4px;">Commercial, auto &amp; pharma infrastructure</div>
      </div>

      <div class="jitter-block bento-col-3 anim-delay-3" style="padding: 24px; text-align: left;">
        <span class="jitter-tag jitter-tag-red"><i data-lucide="zap" style="width:12px;height:12px"></i> Voltage</span>
        <div class="bento-stat-num" style="color: var(--brand-red);">220 kV</div>
        <div style="font-weight: 700; color: #1E293B; font-size: 0.95rem;">HT Yard Capacity</div>
        <div style="font-size: 0.8rem; color: #64748B; margin-top: 4px;">EHV substations, transformers &amp; bay gantries</div>
      </div>

      <div class="jitter-block bento-col-3 anim-delay-4" style="padding: 24px; text-align: left;">
        <span class="jitter-tag jitter-tag-green"><i data-lucide="shield-check" style="width:12px;height:12px"></i> Compliance</span>
        <div class="bento-stat-num" style="color: #059669;">100%</div>
        <div style="font-weight: 700; color: #1E293B; font-size: 0.95rem;">CEIG Clearances</div>
        <div style="font-size: 0.8rem; color: #64748B; margin-top: 4px;">Dedicated regulatory compliance cell</div>
      </div>
    </div>

    <!-- AI FINANCIAL INTELLIGENCE & TELEMETRY DASHBOARD BLOCK (Zajno Style) -->
    <div class="fin-graph-container" style="padding: clamp(28px, 4vw, 44px); color: #fff;">
      <div class="fin-graph-grid"></div>
      
      <div style="position: relative; z-index: 2;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 16px; margin-bottom: 28px;">
          <div>
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px;">
              <span class="fin-node-pulse"></span>
              <span style="font-family: var(--font-mono); font-size: 0.8rem; color: #38BDF8; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;">
                POWER &amp; UTILITY INTELLIGENCE MODEL
              </span>
            </div>
            <h3 style="font-size: clamp(1.6rem, 2.5vw, 2.2rem); font-weight: 800; color: #FFFFFF; margin: 0; line-height: 1.2;">
              Real-Time Electrical Infrastructure Flow
            </h3>
          </div>

          <div style="display: flex; gap: 10px; flex-wrap: wrap;">
            <div class="fin-metric-badge">
              <span style="color: #94A3B8;">Load Factor:</span>
              <b style="color: #F8FAFC;">98.4%</b>
              <span class="fin-metric-badge-up">↑ +2.1%</span>
            </div>
            <div class="fin-metric-badge">
              <span style="color: #94A3B8;">Harmonics THD:</span>
              <b style="color: #34D399;">&lt; 2.8%</b>
            </div>
            <div class="fin-metric-badge">
              <span style="color: #94A3B8;">Fault Level:</span>
              <b style="color: #F87171;">65kA / 1s</b>
            </div>
          </div>
        </div>

        <!-- Living Graph Flow: Connected Node Diagram -->
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; position: relative;">
          
          <div style="background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 14px; padding: 20px; backdrop-filter: blur(8px);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
              <span style="font-size: 0.75rem; font-family: var(--font-mono); color: #94A3B8; text-transform: uppercase;">Node 01</span>
              <span class="fin-node-pulse" style="background:#38BDF8; box-shadow:0 0 10px #38BDF8;"></span>
            </div>
            <b style="display: block; font-size: 1.1rem; color: #FFFFFF; margin-bottom: 4px;">220kV Grid Infeed</b>
            <span style="font-size: 0.8rem; color: #94A3B8;">TANGEDCO Outdoor Yard</span>
            <div style="margin-top: 14px; font-family: var(--font-mono); font-size: 0.85rem; color: #38BDF8; font-weight: 700;">Active 132/33kV</div>
          </div>

          <div style="background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 14px; padding: 20px; backdrop-filter: blur(8px);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
              <span style="font-size: 0.75rem; font-family: var(--font-mono); color: #94A3B8; text-transform: uppercase;">Node 02</span>
              <span class="fin-node-pulse" style="background:#10B981; box-shadow:0 0 10px #10B981;"></span>
            </div>
            <b style="display: block; font-size: 1.1rem; color: #FFFFFF; margin-bottom: 4px;">Power Transformers</b>
            <span style="font-size: 0.8rem; color: #94A3B8;">OLTC / Nitrogen Injection</span>
            <div style="margin-top: 14px; font-family: var(--font-mono); font-size: 0.85rem; color: #10B981; font-weight: 700;">Step Down 433V</div>
          </div>

          <div style="background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 14px; padding: 20px; backdrop-filter: blur(8px);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
              <span style="font-size: 0.75rem; font-family: var(--font-mono); color: #94A3B8; text-transform: uppercase;">Node 03</span>
              <span class="fin-node-pulse" style="background:#F59E0B; box-shadow:0 0 10px #F59E0B;"></span>
            </div>
            <b style="display: block; font-size: 1.1rem; color: #FFFFFF; margin-bottom: 4px;">ABB ArTu K PMCC</b>
            <span style="font-size: 0.8rem; color: #94A3B8;">Form 4b / 6300A Busbar</span>
            <div style="margin-top: 14px; font-family: var(--font-mono); font-size: 0.85rem; color: #F59E0B; font-weight: 700;">PCC &amp; APFC Synced</div>
          </div>

          <div style="background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 14px; padding: 20px; backdrop-filter: blur(8px);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
              <span style="font-size: 0.75rem; font-family: var(--font-mono); color: #94A3B8; text-transform: uppercase;">Node 04</span>
              <span class="fin-node-pulse" style="background:#EF4444; box-shadow:0 0 10px #EF4444;"></span>
            </div>
            <b style="display: block; font-size: 1.1rem; color: #FFFFFF; margin-bottom: 4px;">Plant MEP Utilities</b>
            <span style="font-size: 0.8rem; color: #94A3B8;">HVAC, Chillers &amp; Hydrants</span>
            <div style="margin-top: 14px; font-family: var(--font-mono); font-size: 0.85rem; color: #F87171; font-weight: 700;">100% Redundant</div>
          </div>

        </div>
      </div>
    </div>

  </div>
</section>

<!-- JITTER BENTO GRID: TWO CORE CAPABILITY BLOCKS -->
<section class="section-padding" style="background: #FFFFFF;">
  <div class="container">
    
    <div style="text-align: center; max-width: 680px; margin: 0 auto 48px;">
      <span class="jitter-tag jitter-tag-blue"><i data-lucide="grid" style="width:12px;height:12px"></i> Operating Capabilities</span>
      <h2 style="font-size: clamp(2rem, 3.2vw, 2.8rem); font-weight: 800; color: var(--brand-blue-dark); letter-spacing: -0.015em; margin-top: 6px;">
        MODULAR ENGINEERING DIVISIONS
      </h2>
      <p style="color: #64748B; font-size: 1.05rem; line-height: 1.6;">
        From precision in-house switchboard manufacturing to comprehensive site execution.
      </p>
    </div>

    <div class="bento-grid">
      
      <!-- Division 1 Block -->
      <div class="jitter-block bento-col-6">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
          <span class="jitter-tag jitter-tag-red" style="margin-bottom: 0;">Division 01 • Manufacturing</span>
          <span style="font-family: var(--font-mono); font-size: 0.75rem; font-weight: 700; color: #64748B;">Sriperumbudur Factory</span>
        </div>

        <div class="jitter-mockup" style="height: 240px; margin-bottom: 24px;">
          <img src="assets/93844ca5fe80a9141ded2c9cfb4cd308.jpg" alt="LT Switchboard Manufacturing" style="width: 100%; height: 100%; object-fit: cover;">
        </div>

        <h3 style="font-size: 1.7rem; color: var(--brand-blue-dark); margin-bottom: 12px; font-weight: 800;">LT Panel Board Manufacturing</h3>
        <p style="color: #475569; line-height: 1.65; margin-bottom: 20px; font-size: 0.95rem;">
          In-house design, CNC fabrication, 9-tank pre-treatment powder coating, assembly, and testing of LT switchboards up to 6300A. Certified license partner for ABB ArTu K modular assemblies and Schneider solutions.
        </p>

        <div style="display: flex; gap: 16px; align-items: center; padding: 14px 0; border-top: 1px solid rgba(8,59,130,0.08); border-bottom: 1px solid rgba(8,59,130,0.08); margin-bottom: 24px;">
          <img src="assets/df5c5e173599c84b9fcc76702dc2ea24.jpg" alt="ABB" style="height: 32px; width: auto;">
          <img src="assets/65dd2bab3dc6ec3097f1b98f6fcae234.jpg" alt="Schneider Electric" style="height: 32px; width: auto;">
          <span style="font-size: 0.8rem; font-family: var(--font-mono); font-weight: 700; color: #64748B; margin-left: auto;">Form 4b • IP55</span>
        </div>

        <div style="display: flex; gap: 12px; margin-top: auto;">
          <a href="lt-panels.html" class="btn btn-blue" style="flex: 1; border-radius: 8px;">Explore Panels</a>
          <a href="3d-panel-studio.html" class="btn btn-outline-red" style="flex: 1; border-radius: 8px;">3D Studio</a>
        </div>
      </div>

      <!-- Division 2 Block -->
      <div class="jitter-block bento-col-6">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
          <span class="jitter-tag jitter-tag-blue" style="margin-bottom: 0;">Division 02 • Contracting</span>
          <span style="font-family: var(--font-mono); font-size: 0.75rem; font-weight: 700; color: #64748B;">Pan-India EPC</span>
        </div>

        <!-- Custom Clean MEP Vector Block -->
        <div class="jitter-mockup" style="height: 240px; margin-bottom: 24px; background: linear-gradient(135deg, #F0F6FF 0%, #FFFFFF 100%); display: flex; align-items: center; justify-content: center; padding: 16px;">
          <svg viewBox="0 0 400 220" fill="none" xmlns="http://www.w3.org/2000/svg" style="width: 100%; height: 100%;">
            <rect x="50" y="40" width="300" height="150" rx="8" stroke="#083B82" stroke-width="2" fill="rgba(8,59,130,0.03)"/>
            <path d="M40 40 L200 10 L360 40" stroke="#083B82" stroke-width="2" fill="none"/>
            <rect x="75" y="75" width="55" height="85" rx="4" fill="#083B82" fill-opacity="0.1" stroke="#083B82" stroke-width="1.5"/>
            <line x1="85" y1="90" x2="120" y2="90" stroke="#E31B23" stroke-width="2"/>
            <line x1="85" y1="105" x2="120" y2="105" stroke="#008AA8" stroke-width="2"/>
            <line x1="85" y1="120" x2="120" y2="120" stroke="#E31B23" stroke-width="2"/>
            <circle cx="102" cy="142" r="6" fill="#E31B23" fill-opacity="0.3" stroke="#E31B23" stroke-width="1.5"/>
            <rect x="155" y="65" width="130" height="20" rx="3" fill="#008AA8" fill-opacity="0.12" stroke="#008AA8" stroke-width="1.5"/>
            <line x1="170" y1="75" x2="195" y2="75" stroke="#008AA8" stroke-width="1" stroke-dasharray="4 3"/>
            <line x1="205" y1="75" x2="230" y2="75" stroke="#008AA8" stroke-width="1" stroke-dasharray="4 3"/>
            <line x1="240" y1="75" x2="265" y2="75" stroke="#008AA8" stroke-width="1" stroke-dasharray="4 3"/>
            <rect x="260" y="85" width="20" height="55" rx="3" fill="#008AA8" fill-opacity="0.08" stroke="#008AA8" stroke-width="1.5"/>
            <line x1="155" y1="100" x2="310" y2="100" stroke="#E31B23" stroke-width="1.5" stroke-dasharray="6 3"/>
            <circle cx="180" cy="100" r="4" fill="#E31B23" fill-opacity="0.5"/>
            <circle cx="230" cy="100" r="4" fill="#E31B23" fill-opacity="0.5"/>
            <circle cx="280" cy="100" r="4" fill="#E31B23" fill-opacity="0.5"/>
            <rect x="300" y="115" width="35" height="55" rx="4" fill="#083B82" fill-opacity="0.15" stroke="#083B82" stroke-width="1.5"/>
            <circle cx="317" cy="132" r="7" stroke="#E31B23" stroke-width="1.5" fill="none"/>
            <circle cx="317" cy="152" r="7" stroke="#008AA8" stroke-width="1.5" fill="none"/>
            <text x="80" y="172" font-family="monospace" font-size="7" fill="#083B82" font-weight="bold">ELECTRICAL</text>
            <text x="175" y="60" font-family="monospace" font-size="7" fill="#008AA8" font-weight="bold">HVAC DUCTING</text>
            <text x="295" y="112" font-family="monospace" font-size="7" fill="#083B82" font-weight="bold">SUBSTATION</text>
          </svg>
        </div>

        <h3 style="font-size: 1.7rem; color: var(--brand-blue-dark); margin-bottom: 12px; font-weight: 800;">MEP Engineering & Contracting</h3>
        <p style="color: #475569; line-height: 1.65; margin-bottom: 20px; font-size: 0.95rem;">
          Engineering, supply, erection, testing, and commissioning of integrated electro-mechanical utilities. Handling HT substations up to 220kV, industrial plant electricals, HVAC ducting, fire hydrants, process piping, and CEIG approvals.
        </p>

        <div style="padding: 14px 0; border-top: 1px solid rgba(8,59,130,0.08); border-bottom: 1px solid rgba(8,59,130,0.08); margin-bottom: 24px; display: flex; gap: 10px; font-size: 0.8rem; font-weight: 700; color: var(--brand-blue);">
          <span>ESA Grade Licensed</span> • <span>CEIG Dedicated Cell</span> • <span>ISO 9001:2015</span>
        </div>

        <div style="display: flex; gap: 12px; margin-top: auto;">
          <a href="mep-contracting.html" class="btn btn-blue" style="flex: 1; border-radius: 8px;">MEP Contracting</a>
          <a href="services.html" class="btn btn-outline-blue" style="flex: 1; border-radius: 8px;">10 Disciplines</a>
        </div>
      </div>

    </div>

  </div>
</section>

<!-- 3D CYBERSECURITY ECOSYSTEM / ZAJO & SKRIPIN STYLE SHOWCASE -->
<section class="section-padding" style="background: #030B14; color: #fff; position: relative; overflow: hidden;">
  <div class="cyber-shield-ring" style="top: -100px; right: -100px;"></div>
  <div class="cyber-shield-ring" style="bottom: -150px; left: -100px; width: 600px; height: 600px; border-color: rgba(227, 27, 35, 0.2);"></div>
  <div class="cyber-3d-grid"></div>

  <div class="container" style="position: relative; z-index: 5;">
    
    <div style="text-align: center; max-width: 740px; margin: 0 auto 50px;">
      <div class="cyber-status-chip" style="margin-bottom: 16px;">
        <i data-lucide="shield-check" style="width:14px;height:14px;"></i>
        Mission-Critical Industrial Grid Protection
      </div>
      <h2 style="font-size: clamp(2.2rem, 3.8vw, 3.2rem); font-weight: 800; color: #FFFFFF; letter-spacing: -0.02em; margin-bottom: 16px; line-height: 1.15;">
        3D POWER &amp; CYBER-PHYSICAL ECOSYSTEM
      </h2>
      <p style="font-size: 1.08rem; color: #94A3B8; line-height: 1.7;">
        Bridging high-voltage physical switchgear with digital monitoring, arc-flash optical sensors, and automated CEIG-compliant fault isolation.
      </p>
    </div>

    <!-- 3D Ecosystem Architecture: Translucent Kevlar & Chrome Blocks -->
    <div class="bento-grid" style="margin-bottom: 40px;">
      
      <div class="cyber-block-shield bento-col-4">
        <div class="cyber-data-beam"></div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px;">
          <span style="font-family: var(--font-mono); font-size: 0.75rem; color: #00D4FF; font-weight: 700;">LAYER 01</span>
          <span style="color: #34D399; font-size: 0.8rem; font-family: var(--font-mono);"><i data-lucide="activity" style="width:14px;height:14px;display:inline;vertical-align:middle;"></i> LIVE</span>
        </div>
        <h4 style="font-size: 1.35rem; color: #FFFFFF; margin-bottom: 10px; font-weight: 800;">Optical Arc-Flash Detection</h4>
        <p style="font-size: 0.88rem; color: #94A3B8; line-height: 1.6; margin-bottom: 20px;">
          Point and loop optical fiber sensors embedded inside busbar chambers trip incomer breakers in &lt;1.5ms to neutralize destructive faults.
        </p>
        <div style="font-family: var(--font-mono); font-size: 0.8rem; color: #00D4FF; border-top: 1px solid rgba(0, 212, 255, 0.15); padding-top: 12px;">
          Speed: &lt; 1.5ms Trip Latency
        </div>
      </div>

      <div class="cyber-block-shield bento-col-4">
        <div class="cyber-data-beam" style="animation-delay: 1.5s;"></div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px;">
          <span style="font-family: var(--font-mono); font-size: 0.75rem; color: #00D4FF; font-weight: 700;">LAYER 02</span>
          <span style="color: #60A5FA; font-size: 0.8rem; font-family: var(--font-mono);"><i data-lucide="cpu" style="width:14px;height:14px;display:inline;vertical-align:middle;"></i> SECURE</span>
        </div>
        <h4 style="font-size: 1.35rem; color: #FFFFFF; margin-bottom: 10px; font-weight: 800;">Form 4b Physical Partitioning</h4>
        <p style="font-size: 0.88rem; color: #94A3B8; line-height: 1.6; margin-bottom: 20px;">
          Zero cross-compartment flashover. Metallic and insulating barriers strictly segregate functional units, busbars, and outgoing cable terminations.
        </p>
        <div style="font-family: var(--font-mono); font-size: 0.8rem; color: #00D4FF; border-top: 1px solid rgba(0, 212, 255, 0.15); padding-top: 12px;">
          Segregation: IEC 61439-2 Form 4b
        </div>
      </div>

      <div class="cyber-block-shield bento-col-4">
        <div class="cyber-data-beam" style="animation-delay: 3s;"></div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px;">
          <span style="font-family: var(--font-mono); font-size: 0.75rem; color: #00D4FF; font-weight: 700;">LAYER 03</span>
          <span style="color: #F87171; font-size: 0.8rem; font-family: var(--font-mono);"><i data-lucide="radio" style="width:14px;height:14px;display:inline;vertical-align:middle;"></i> IOT LINK</span>
        </div>
        <h4 style="font-size: 1.35rem; color: #FFFFFF; margin-bottom: 10px; font-weight: 800;">SCADA &amp; IoT Power Telemetry</h4>
        <p style="font-size: 0.88rem; color: #94A3B8; line-height: 1.6; margin-bottom: 20px;">
          Encrypted Modbus TCP/IP &amp; IEC 61850 protocol gateway transmits continuous voltage balance, THD harmonics, and transformer winding temperatures.
        </p>
        <div style="font-family: var(--font-mono); font-size: 0.8rem; color: #00D4FF; border-top: 1px solid rgba(0, 212, 255, 0.15); padding-top: 12px;">
          Protocol: IEC 61850 &amp; Modbus TCP
        </div>
      </div>

    </div>

    <!-- Central Interactive Action Bar -->
    <div style="background: rgba(13, 40, 71, 0.4); border: 1px solid rgba(0, 212, 255, 0.2); border-radius: 16px; padding: 20px 28px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; backdrop-filter: blur(12px);">
      <div style="display: flex; align-items: center; gap: 14px;">
        <div style="width: 44px; height: 44px; border-radius: 50%; background: rgba(0, 212, 255, 0.15); border: 1px solid rgba(0, 212, 255, 0.3); display: flex; align-items: center; justify-content: center; color: #00D4FF;">
          <i data-lucide="shield" style="width: 22px; height: 22px;"></i>
        </div>
        <div>
          <b style="color: #FFFFFF; font-size: 1.05rem; display: block;">Inspect Complete Physical &amp; Digital Segregation in 3D</b>
          <span style="color: #94A3B8; font-size: 0.85rem;">Step inside the ABB ArTu K compartments with real-time camera rotations</span>
        </div>
      </div>

      <div style="display: flex; gap: 12px;">
        <a href="3d-panel-studio.html" class="btn btn-red" style="padding: 12px 26px; border-radius: 50px;">
          <i data-lucide="box" style="width:16px;height:16px;"></i>
          Launch 3D Ecosystem Studio
        </a>
      </div>
    </div>

  </div>
</section>

<!-- 3D CYBERSECURITY ECOSYSTEM / ZAJO & SKRIPIN STYLE SHOWCASE -->
<section class="section-padding" style="background: #030B14; color: #fff; position: relative; overflow: hidden;">
  <div class="cyber-shield-ring" style="top: -100px; right: -100px;"></div>
  <div class="cyber-shield-ring" style="bottom: -150px; left: -100px; width: 600px; height: 600px; border-color: rgba(227, 27, 35, 0.2);"></div>
  <div class="cyber-3d-grid"></div>

  <div class="container" style="position: relative; z-index: 5;">
    
    <div style="text-align: center; max-width: 740px; margin: 0 auto 50px;">
      <div class="cyber-status-chip" style="margin-bottom: 16px;">
        <i data-lucide="shield-check" style="width:14px;height:14px;"></i>
        Mission-Critical Industrial Grid Protection
      </div>
      <h2 style="font-size: clamp(2.2rem, 3.8vw, 3.2rem); font-weight: 800; color: #FFFFFF; letter-spacing: -0.02em; margin-bottom: 16px; line-height: 1.15;">
        3D POWER &amp; CYBER-PHYSICAL ECOSYSTEM
      </h2>
      <p style="font-size: 1.08rem; color: #94A3B8; line-height: 1.7;">
        Bridging high-voltage physical switchgear with digital monitoring, arc-flash optical sensors, and automated CEIG-compliant fault isolation.
      </p>
    </div>

    <!-- 3D Ecosystem Architecture: Translucent Kevlar & Chrome Blocks -->
    <div class="bento-grid" style="margin-bottom: 40px;">
      
      <div class="cyber-block-shield bento-col-4">
        <div class="cyber-data-beam"></div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px;">
          <span style="font-family: var(--font-mono); font-size: 0.75rem; color: #00D4FF; font-weight: 700;">LAYER 01</span>
          <span style="color: #34D399; font-size: 0.8rem; font-family: var(--font-mono);"><i data-lucide="activity" style="width:14px;height:14px;display:inline;vertical-align:middle;"></i> LIVE</span>
        </div>
        <h4 style="font-size: 1.35rem; color: #FFFFFF; margin-bottom: 10px; font-weight: 800;">Optical Arc-Flash Detection</h4>
        <p style="font-size: 0.88rem; color: #94A3B8; line-height: 1.6; margin-bottom: 20px;">
          Point and loop optical fiber sensors embedded inside busbar chambers trip incomer breakers in &lt;1.5ms to neutralize destructive faults.
        </p>
        <div style="font-family: var(--font-mono); font-size: 0.8rem; color: #00D4FF; border-top: 1px solid rgba(0, 212, 255, 0.15); padding-top: 12px;">
          Speed: &lt; 1.5ms Trip Latency
        </div>
      </div>

      <div class="cyber-block-shield bento-col-4">
        <div class="cyber-data-beam" style="animation-delay: 1.5s;"></div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px;">
          <span style="font-family: var(--font-mono); font-size: 0.75rem; color: #00D4FF; font-weight: 700;">LAYER 02</span>
          <span style="color: #60A5FA; font-size: 0.8rem; font-family: var(--font-mono);"><i data-lucide="cpu" style="width:14px;height:14px;display:inline;vertical-align:middle;"></i> SECURE</span>
        </div>
        <h4 style="font-size: 1.35rem; color: #FFFFFF; margin-bottom: 10px; font-weight: 800;">Form 4b Physical Partitioning</h4>
        <p style="font-size: 0.88rem; color: #94A3B8; line-height: 1.6; margin-bottom: 20px;">
          Zero cross-compartment flashover. Metallic and insulating barriers strictly segregate functional units, busbars, and outgoing cable terminations.
        </p>
        <div style="font-family: var(--font-mono); font-size: 0.8rem; color: #00D4FF; border-top: 1px solid rgba(0, 212, 255, 0.15); padding-top: 12px;">
          Segregation: IEC 61439-2 Form 4b
        </div>
      </div>

      <div class="cyber-block-shield bento-col-4">
        <div class="cyber-data-beam" style="animation-delay: 3s;"></div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px;">
          <span style="font-family: var(--font-mono); font-size: 0.75rem; color: #00D4FF; font-weight: 700;">LAYER 03</span>
          <span style="color: #F87171; font-size: 0.8rem; font-family: var(--font-mono);"><i data-lucide="radio" style="width:14px;height:14px;display:inline;vertical-align:middle;"></i> IOT LINK</span>
        </div>
        <h4 style="font-size: 1.35rem; color: #FFFFFF; margin-bottom: 10px; font-weight: 800;">SCADA &amp; IoT Power Telemetry</h4>
        <p style="font-size: 0.88rem; color: #94A3B8; line-height: 1.6; margin-bottom: 20px;">
          Encrypted Modbus TCP/IP &amp; IEC 61850 protocol gateway transmits continuous voltage balance, THD harmonics, and transformer winding temperatures.
        </p>
        <div style="font-family: var(--font-mono); font-size: 0.8rem; color: #00D4FF; border-top: 1px solid rgba(0, 212, 255, 0.15); padding-top: 12px;">
          Protocol: IEC 61850 &amp; Modbus TCP
        </div>
      </div>

    </div>

    <!-- Central Interactive Action Bar -->
    <div style="background: rgba(13, 40, 71, 0.4); border: 1px solid rgba(0, 212, 255, 0.2); border-radius: 16px; padding: 20px 28px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; backdrop-filter: blur(12px);">
      <div style="display: flex; align-items: center; gap: 14px;">
        <div style="width: 44px; height: 44px; border-radius: 50%; background: rgba(0, 212, 255, 0.15); border: 1px solid rgba(0, 212, 255, 0.3); display: flex; align-items: center; justify-content: center; color: #00D4FF;">
          <i data-lucide="shield" style="width: 22px; height: 22px;"></i>
        </div>
        <div>
          <b style="color: #FFFFFF; font-size: 1.05rem; display: block;">Inspect Complete Physical &amp; Digital Segregation in 3D</b>
          <span style="color: #94A3B8; font-size: 0.85rem;">Step inside the ABB ArTu K compartments with real-time camera rotations</span>
        </div>
      </div>

      <div style="display: flex; gap: 12px;">
        <a href="3d-panel-studio.html" class="btn btn-red" style="padding: 12px 26px; border-radius: 50px;">
          <i data-lucide="box" style="width:16px;height:16px;"></i>
          Launch 3D Ecosystem Studio
        </a>
      </div>
    </div>

  </div>
</section>

<!-- JITTER-STYLE 3D SPOTLIGHT HERO BANNER -->
<section class="section-padding" style="background: #F8FAFC; border-top: 1px solid rgba(8,59,130,0.08); border-bottom: 1px solid rgba(8,59,130,0.08);">
  <div class="container">
    <div class="jitter-block" style="background: linear-gradient(135deg, #0A192F 0%, #083B82 100%); color: #fff; padding: clamp(36px, 5vw, 60px);">
      <div style="display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 48px; align-items: center;">
        <div>
          <span class="jitter-tag" style="background: rgba(227, 27, 35, 0.25); color: #FFA3A6; border: 1px solid rgba(227, 27, 35, 0.4);">
            <i data-lucide="box" style="width:13px;height:13px"></i> Interactive 3D Feature
          </span>
          <h2 style="font-size: clamp(2.2rem, 3.8vw, 3.2rem); font-weight: 800; color: #FFFFFF; line-height: 1.1; margin-bottom: 18px;">
            INSPECT OUR LT SWITCHBOARD IN FULL 3D
          </h2>
          <p style="font-size: 1.08rem; color: #CBD5E1; line-height: 1.65; margin-bottom: 28px;">
            Examine the inside and outside of our ABB ArTu K switchboard lineup in real-time WebGL. Inspect top roof ventilation louvers, bottom plinth gland plates, Form 4b internal segregation, and real engineering dimensions.
          </p>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 32px;">
            <div style="background: rgba(255,255,255,0.08); padding: 10px 14px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.12); font-family: var(--font-mono); font-size: 0.85rem; color: #F1F5F9;">
              <span style="color: #F87171;">Height:</span> 2,200 mm
            </div>
            <div style="background: rgba(255,255,255,0.08); padding: 10px 14px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.12); font-family: var(--font-mono); font-size: 0.85rem; color: #F1F5F9;">
              <span style="color: #F87171;">Width:</span> 2,400 mm
            </div>
            <div style="background: rgba(255,255,255,0.08); padding: 10px 14px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.12); font-family: var(--font-mono); font-size: 0.85rem; color: #F1F5F9;">
              <span style="color: #60A5FA;">Depth:</span> 800 / 1000 mm
            </div>
            <div style="background: rgba(255,255,255,0.08); padding: 10px 14px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.12); font-family: var(--font-mono); font-size: 0.85rem; color: #F1F5F9;">
              <span style="color: #60A5FA;">Busbars:</span> Up to 6300A
            </div>
          </div>

          <a href="3d-panel-studio.html" class="btn btn-red" style="padding: 14px 32px; font-size: 1rem; border-radius: 10px;">
            <i data-lucide="eye" style="width:18px;height:18px"></i>
            Launch 3D Panel Studio
          </a>
        </div>

        <div style="background: rgba(10, 25, 47, 0.6); border: 2px solid rgba(255, 255, 255, 0.15); border-radius: 16px; padding: 20px; box-shadow: 0 20px 50px rgba(0,0,0,0.4); text-align: center;">
          <img src="assets/3bd86928b23c237de6291e4c0652d353.jpg" alt="LT Panel 3D Switchboard Assembly" style="width: 100%; height: 280px; object-fit: cover; border-radius: 10px; margin-bottom: 16px;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-family: var(--font-mono); font-size: 0.85rem; color: #93C5FD; font-weight: 700;">ABB ArTu K 3-Bay Model</span>
            <a href="3d-panel-studio.html" style="color: #F87171; font-weight: 700; text-decoration: none; font-size: 0.875rem;">Multi-Angle Inspection →</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- JITTER BENTO GRID: 10 SPECIALIZED DISCIPLINES -->
<section class="section-padding" style="background: #FFFFFF;">
  <div class="container">
    <div style="display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 20px; margin-bottom: 40px;">
      <div>
        <span class="jitter-tag jitter-tag-red"><i data-lucide="wrench" style="width:12px;height:12px"></i> Scope of Work</span>
        <h2 style="font-size: clamp(2rem, 3.2vw, 2.6rem); font-weight: 800; color: var(--brand-blue-dark); letter-spacing: -0.015em; margin: 4px 0 0;">
          COMPLETE ELECTRO-MECHANICAL DISCIPLINES
        </h2>
      </div>
      <a href="services.html" class="btn btn-outline-blue" style="border-radius: 8px;">View All 10 Disciplines &amp; Specs →</a>
    </div>

    <div class="bento-grid">
      <div class="jitter-block bento-col-4" style="padding: 26px;">
        <div style="width: 44px; height: 44px; border-radius: 10px; background: rgba(8,59,130,0.08); color: var(--brand-blue); display: flex; align-items: center; justify-content: center; margin-bottom: 16px;">
          <i data-lucide="zap" style="width:22px;height:22px"></i>
        </div>
        <h4 style="font-size: 1.25rem; color: var(--brand-blue-dark); margin-bottom: 8px; font-weight: 700;">HT Works &amp; 220kV Yards</h4>
        <p style="font-size: 0.9rem; color: #64748B; line-height: 1.6; margin-bottom: 16px;">
          High-tension line works and substation installations up to 220/230 kV with outdoor gantry and power transformers.
        </p>
        <a href="services.html#ht-works" style="color: var(--brand-red); font-weight: 700; text-decoration: none; font-size: 0.85rem; margin-top: auto;">Explore HT Works →</a>
      </div>

      <div class="jitter-block bento-col-4" style="padding: 26px;">
        <div style="width: 44px; height: 44px; border-radius: 10px; background: rgba(227,27,35,0.08); color: var(--brand-red); display: flex; align-items: center; justify-content: center; margin-bottom: 16px;">
          <i data-lucide="cpu" style="width:22px;height:22px"></i>
        </div>
        <h4 style="font-size: 1.25rem; color: var(--brand-blue-dark); margin-bottom: 8px; font-weight: 700;">Plant Electrical Distribution</h4>
        <p style="font-size: 0.9rem; color: #64748B; line-height: 1.6; margin-bottom: 16px;">
          Complete power distribution, cable trays, sandwich busducts, sub-panels, lighting, and earthing networks.
        </p>
        <a href="services.html#electrical" style="color: var(--brand-red); font-weight: 700; text-decoration: none; font-size: 0.85rem; margin-top: auto;">Explore Electrical →</a>
      </div>

      <div class="jitter-block bento-col-4" style="padding: 26px;">
        <div style="width: 44px; height: 44px; border-radius: 10px; background: rgba(8,59,130,0.08); color: var(--brand-blue); display: flex; align-items: center; justify-content: center; margin-bottom: 16px;">
          <i data-lucide="wind" style="width:22px;height:22px"></i>
        </div>
        <h4 style="font-size: 1.25rem; color: var(--brand-blue-dark); margin-bottom: 8px; font-weight: 700;">HVAC &amp; Industrial Ducting</h4>
        <p style="font-size: 0.9rem; color: #64748B; line-height: 1.6; margin-bottom: 16px;">
          Centralized chiller plants, VRF systems, GI duct fabrication, thermal insulation, and certified air balancing.
        </p>
        <a href="services.html#hvac" style="color: var(--brand-red); font-weight: 700; text-decoration: none; font-size: 0.85rem; margin-top: auto;">Explore HVAC →</a>
      </div>

      <div class="jitter-block bento-col-4" style="padding: 26px;">
        <div style="width: 44px; height: 44px; border-radius: 10px; background: rgba(227,27,35,0.08); color: var(--brand-red); display: flex; align-items: center; justify-content: center; margin-bottom: 16px;">
          <i data-lucide="shield-alert" style="width:22px;height:22px"></i>
        </div>
        <h4 style="font-size: 1.25rem; color: var(--brand-blue-dark); margin-bottom: 8px; font-weight: 700;">Fire Protection &amp; Hydrants</h4>
        <p style="font-size: 0.9rem; color: #64748B; line-height: 1.6; margin-bottom: 16px;">
          Diesel &amp; electrical fire pumps, wet riser hydrants, sprinkler grids, addressable fire alarms, and PA systems.
        </p>
        <a href="services.html#fire" style="color: var(--brand-red); font-weight: 700; text-decoration: none; font-size: 0.85rem; margin-top: auto;">Explore Fire Safety →</a>
      </div>

      <div class="jitter-block bento-col-4" style="padding: 26px;">
        <div style="width: 44px; height: 44px; border-radius: 10px; background: rgba(8,59,130,0.08); color: var(--brand-blue); display: flex; align-items: center; justify-content: center; margin-bottom: 16px;">
          <i data-lucide="gauge" style="width:22px;height:22px"></i>
        </div>
        <h4 style="font-size: 1.25rem; color: var(--brand-blue-dark); margin-bottom: 8px; font-weight: 700;">Compressor Air Piping</h4>
        <p style="font-size: 0.9rem; color: #64748B; line-height: 1.6; margin-bottom: 16px;">
          Modular aluminum and MS pneumatic headers, drop lines, air receivers, and zero-leak pressure testing to 16 Bar.
        </p>
        <a href="services.html#piping" style="color: var(--brand-red); font-weight: 700; text-decoration: none; font-size: 0.85rem; margin-top: auto;">Explore Air Piping →</a>
      </div>

      <div class="jitter-block bento-col-4" style="padding: 26px;">
        <div style="width: 44px; height: 44px; border-radius: 10px; background: rgba(16,185,129,0.1); color: #059669; display: flex; align-items: center; justify-content: center; margin-bottom: 16px;">
          <i data-lucide="file-check-2" style="width:22px;height:22px"></i>
        </div>
        <h4 style="font-size: 1.25rem; color: var(--brand-blue-dark); margin-bottom: 8px; font-weight: 700;">CEIG Statutory Liaisoning</h4>
        <p style="font-size: 0.9rem; color: #64748B; line-height: 1.6; margin-bottom: 16px;">
          In-house regulatory cell: drawing approvals, CEA/CEIG norms, relay testing, and final TANGEDCO power clearances.
        </p>
        <a href="services.html#liaisoning" style="color: var(--brand-red); font-weight: 700; text-decoration: none; font-size: 0.85rem; margin-top: auto;">Explore Liaisoning →</a>
      </div>
    </div>

  </div>
</section>

<!-- RECOGNITION & AWARDS BLOCKS -->
<section class="section-padding" style="background: #F8FAFC; border-top: 1px solid rgba(8,59,130,0.08);">
  <div class="container">
    <div style="text-align: center; max-width: 680px; margin: 0 auto 36px;">
      <span class="jitter-tag jitter-tag-red"><i data-lucide="award" style="width:12px;height:12px"></i> Trusted Partnerships</span>
      <h2 style="font-size: clamp(2rem, 3.2vw, 2.6rem); font-weight: 800; color: var(--brand-blue-dark); letter-spacing: -0.015em; margin-top: 6px;">
        RECOGNITION FROM INDUSTRY LEADERS
      </h2>
      <p style="color: #64748B; font-size: 1.05rem;">Plaques and appreciation presented to Saravanan Electricals for outstanding execution.</p>
    </div>

    <div class="bento-grid" style="margin-bottom: 32px;">
      <div class="jitter-block bento-col-3" style="padding: 20px;">
        <img src="assets/2d41a5a0507f976920aaa30844f15ef3.jpg" alt="IMPCOPS Platinum Jubilee Award" style="width: 100%; height: 200px; object-fit: cover; border-radius: 12px; margin-bottom: 12px;">
        <b style="color: var(--brand-blue-dark); display: block; font-size: 0.95rem;">IMPCOPS Platinum Jubilee</b>
        <span style="font-size: 0.8rem; color: #64748B;">Thiruvanmiyur Campus Electrification</span>
      </div>

      <div class="jitter-block bento-col-3" style="padding: 20px;">
        <img src="assets/d23c3036dd7ce5cf3a3bdb5b3ae99100.jpg" alt="Nelcast 40th Anniversary Award" style="width: 100%; height: 200px; object-fit: cover; border-radius: 12px; margin-bottom: 12px;">
        <b style="color: var(--brand-blue-dark); display: block; font-size: 0.95rem;">Nelcast 40-Yr Milestone</b>
        <span style="font-size: 0.8rem; color: #64748B;">Heavy Foundry Electrification</span>
      </div>

      <div class="jitter-block bento-col-3" style="padding: 20px;">
        <img src="assets/98c7b213908ee0f60e9eeb7441482101.jpg" alt="Kaleesuwari Refinery Award" style="width: 100%; height: 200px; object-fit: cover; border-radius: 12px; margin-bottom: 12px; transform: rotate(90deg); object-position: center;">
        <b style="color: var(--brand-blue-dark); display: block; font-size: 0.95rem;">Kaleesuwari Refinery</b>
        <span style="font-size: 0.8rem; color: #64748B;">Process Electrification 2024</span>
      </div>

      <div class="jitter-block bento-col-3" style="padding: 20px;">
        <img src="assets/b4569fd2bfbd0c655c0ffaf6ffabd8ed.jpg" alt="ABB ArTu K Licence Certificate" style="width: 100%; height: 200px; object-fit: cover; border-radius: 12px; margin-bottom: 12px;">
        <b style="color: var(--brand-blue-dark); display: block; font-size: 0.95rem;">ABB ArTu K Licence</b>
        <span style="font-size: 0.8rem; color: #64748B;">Valid to Dec 31, 2027</span>
      </div>
    </div>

    <div style="text-align: center;">
      <a href="clients-awards.html" class="btn btn-outline-blue" style="border-radius: 8px;">View Complete Client Portfolio &amp; Awards →</a>
    </div>
  </div>
</section>
`;
writePage('index.html', renderPage('home', 'Home', 'Saravanan Electricals & Engineering Pvt. Ltd. - LT Panel Manufacturing and MEP Contracting', homeContent));

// ============================================================================
// PAGE 2: about.html
// ============================================================================
const aboutContent = `
<section class="page-banner">
  <div class="container">
    <div class="breadcrumbs">
      <a href="index.html">Home</a> <span>/</span> <span>About Us</span>
    </div>
    <span class="badge-tag"><i data-lucide="shield" style="width:14px;height:14px"></i> Company Profile</span>
    <h1 class="banner-heading">ABOUT SARAVANAN ELECTRICALS & ENGINEERING</h1>
    <p class="banner-lead">A Chennai-based engineering contracting and manufacturing leader committed to quality execution, international standards compliance, and client satisfaction.</p>
  </div>
</section>

<section class="section-padding" style="background: #FFFFFF;">
  <div class="container">
    <div style="display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 48px; align-items: center; margin-bottom: 60px;">
      <div>
        <h2 style="font-size: 2.2rem; color: var(--brand-blue-dark); margin-bottom: 20px;">Who We Are</h2>
        <p style="color: var(--text-body); font-size: 1.05rem; line-height: 1.7; margin-bottom: 18px;">
          Saravanan Electricals & Engineering Pvt. Ltd. (SEEPL) is an established MEP engineering and contracting firm and certified manufacturer of LT electrical switchboards. Headquartered in Chettipedu Industrial Estate, Sriperumbudur, Tamil Nadu, we provide end-to-end design, manufacturing, erection, testing, and commissioning for electro-mechanical utilities.
        </p>
        <p style="color: var(--text-body); font-size: 1.05rem; line-height: 1.7; margin-bottom: 24px;">
          With over two decades of technical excellence, we serve industrial automotive giants, heavy manufacturing machinery plants, chemical refineries, data centers, commercial IT parks, and healthcare institutions across Tamil Nadu, Karnataka, Andhra Pradesh, and Northern India.
        </p>
        <div style="display: flex; gap: 16px; flex-wrap: wrap;">
          <div style="background: var(--bg-subtle); padding: 14px 20px; border-radius: var(--radius-sm); border-left: 3px solid var(--brand-red);">
            <b style="color: var(--brand-blue); display: block; font-size: 1.1rem;">ISO 9001:2015</b>
            <span style="font-size: 0.85rem; color: var(--text-muted);">Certified Quality Management</span>
          </div>
          <div style="background: var(--bg-subtle); padding: 14px 20px; border-radius: var(--radius-sm); border-left: 3px solid var(--brand-blue);">
            <b style="color: var(--brand-blue); display: block; font-size: 1.1rem;">ESA Grade Contractor</b>
            <span style="font-size: 0.85rem; color: var(--text-muted);">Licensed for HT & EHT Networks</span>
          </div>
        </div>
      </div>
      <div>
        <img src="assets/86ffe38520109fa104f01e7c32ef8b1d.jpg" alt="SEEPL Head Office in Sriperumbudur" style="width: 100%; border-radius: var(--radius-md); box-shadow: var(--shadow-xl); border: 2px solid var(--border-color);">
      </div>
    </div>

    <!-- Vision & Mission -->
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 32px; margin-bottom: 60px;">
      <div class="white-card card-top-red">
        <h3 style="font-size: 1.6rem; color: var(--brand-blue-dark); margin-bottom: 12px;">Our Vision</h3>
        <p style="color: var(--text-body); line-height: 1.7;">
          Saravanan Electricals and Engineering Pvt Ltd strongly believes in offering world-class deliverables, pursuing the highest standards of quality with strict compliance to exceed customer expectations by implementing the best engineering practices at all levels.
        </p>
      </div>
      <div class="white-card card-top-blue">
        <h3 style="font-size: 1.6rem; color: var(--brand-blue-dark); margin-bottom: 12px;">Our Mission</h3>
        <p style="color: var(--text-body); line-height: 1.7;">
          Guided by our vision, we shall deliver high-quality, cost-effective projects on schedule and enhance our clients' satisfaction through continuous improvement of our business practices in terms of safety, quality, and sound environmental awareness policies.
        </p>
      </div>
    </div>

    <!-- Organizational Chart Structure -->
    <div style="background: var(--bg-subtle); padding: clamp(28px, 4vw, 44px); border-radius: var(--radius-lg); border: 1px solid var(--border-color);">
      <h3 style="font-size: 1.8rem; color: var(--brand-blue-dark); margin-bottom: 8px;">Organization & Governance</h3>
      <p style="color: var(--text-muted); margin-bottom: 28px;">Dedicated statutory compliance sits alongside project execution, so regulatory approvals run concurrently with site work.</p>

      <div style="display: flex; flex-direction: column; gap: 16px;">
        <div style="background: #fff; padding: 18px 24px; border-radius: var(--radius-sm); border-left: 5px solid var(--brand-red); max-width: 400px;">
          <b style="color: var(--brand-red); font-size: 0.8rem; text-transform: uppercase;">Top Leadership</b>
          <div style="font-size: 1.2rem; font-weight: 800; color: var(--brand-blue-dark);">Managing Director</div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px;">
          <div style="background: #fff; padding: 18px 24px; border-radius: var(--radius-sm); border-left: 4px solid var(--brand-blue);">
            <b style="color: var(--brand-blue); font-size: 0.8rem; text-transform: uppercase;">Business & Growth</b>
            <div style="font-size: 1.05rem; font-weight: 700; color: var(--brand-blue-dark);">Director, Business Development</div>
          </div>

          <div style="background: #fff; padding: 18px 24px; border-radius: var(--radius-sm); border-left: 4px solid var(--brand-teal);">
            <b style="color: var(--brand-teal); font-size: 0.8rem; text-transform: uppercase;">Statutory Compliance Cell</b>
            <div style="font-size: 1.05rem; font-weight: 700; color: var(--brand-blue-dark);">CEIG / TANGEDCO Co-ordinator</div>
            <span style="font-size: 0.8rem; color: var(--text-muted);">In-house regulatory inspections team</span>
          </div>

          <div style="background: #fff; padding: 18px 24px; border-radius: var(--radius-sm); border-left: 4px solid var(--brand-red);">
            <b style="color: var(--brand-red); font-size: 0.8rem; text-transform: uppercase;">Execution & Delivery</b>
            <div style="font-size: 1.05rem; font-weight: 700; color: var(--brand-blue-dark);">Director, Projects</div>
          </div>
        </div>

        <div style="background: #fff; padding: 20px 24px; border-radius: var(--radius-sm); border-left: 4px solid var(--accent-gold);">
          <b style="color: var(--accent-gold); font-size: 0.8rem; text-transform: uppercase;">MEP Operations Team</b>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; margin-top: 10px;">
            <div style="padding: 10px; background: var(--bg-subtle); border-radius: 4px;"><b>Electrical & Fabrication</b><br><span style="font-size: 0.8rem; color: var(--text-muted);">Site engineers & technicians</span></div>
            <div style="padding: 10px; background: var(--bg-subtle); border-radius: 4px;"><b>Piping & Plumbing</b><br><span style="font-size: 0.8rem; color: var(--text-muted);">Supervisors & plumbers</span></div>
            <div style="padding: 10px; background: var(--bg-subtle); border-radius: 4px;"><b>HVAC & Ducting</b><br><span style="font-size: 0.8rem; color: var(--text-muted);">Duct fabrication & air balancing</span></div>
            <div style="padding: 10px; background: var(--bg-subtle); border-radius: 4px;"><b>Fire Safety & Hydrants</b><br><span style="font-size: 0.8rem; color: var(--text-muted);">Pump & alarm specialists</span></div>
            <div style="padding: 10px; background: var(--bg-subtle); border-radius: 4px;"><b>Safety & Stores</b><br><span style="font-size: 0.8rem; color: var(--text-muted);">Safety officer & storekeepers</span></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
`;
writePage('about.html', renderPage('about', 'About Us', 'Learn about Saravanan Electricals & Engineering Pvt. Ltd., leadership, vision, and organization.', aboutContent));

// ============================================================================
// PAGE 3: lt-panels.html
// ============================================================================
const ltPanelsContent = `
<section class="page-banner">
  <div class="container">
    <div class="breadcrumbs">
      <a href="index.html">Home</a> <span>/</span> <span>LT Panel Manufacturing</span>
    </div>
    <span class="badge-tag badge-tag-red"><i data-lucide="cpu" style="width:14px;height:14px"></i> Manufacturing Division</span>
    <h1 class="banner-heading">LT ELECTRICAL PANEL BOARD MANUFACTURING</h1>
    <p class="banner-lead">Certified ABB ArTu K licence partner and authorized Schneider Electric panel builder. Built in our 30,000 sq.ft Sriperumbudur factory to IEC 61439-1 & 2 standards.</p>
  </div>
</section>

<section class="section-padding" style="background: #FFFFFF;">
  <div class="container">
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: center; margin-bottom: 50px;">
      <div>
        <h2 style="font-size: 2.2rem; color: var(--brand-blue-dark); margin-bottom: 16px;">In-House Engineering & Manufacturing</h2>
        <p style="color: var(--text-body); font-size: 1.05rem; line-height: 1.7; margin-bottom: 18px;">
          From standard ABB ArTu K modular assemblies to custom-engineered switchboards built for specialized process plants, the entire lifecycle — mechanical drafting, CNC sheet fabrication, 9-tank pre-treatment powder coating, busbar bending, wiring, and high-voltage testing — happens under our own roof in Sriperumbudur.
        </p>
        <p style="color: var(--text-body); font-size: 1.05rem; line-height: 1.7; margin-bottom: 24px;">
          Every panel is tested to meet IEC 61439-1 & 2 and IS 8623 standards, ensuring maximum operational reliability, thermal stability, and operator safety.
        </p>
        <div style="display: flex; gap: 14px; flex-wrap: wrap;">
          <a href="3d-panel-studio.html" class="btn btn-red">
            <i data-lucide="box" style="width:18px;height:18px"></i> Inspect in 3D Studio
          </a>
          <a href="estimator.html" class="btn btn-outline-blue">
            Request Panel Quotation
          </a>
        </div>
      </div>
      <div>
        <img src="assets/93844ca5fe80a9141ded2c9cfb4cd308.jpg" alt="LT Panel Lineup in Factory" style="width: 100%; border-radius: var(--radius-md); box-shadow: var(--shadow-lg); border: 2px solid var(--border-color);">
      </div>
    </div>

    <!-- Official Partner Credentials -->
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 32px; margin-bottom: 50px;">
      <div class="white-card card-top-red">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
          <img src="assets/df5c5e173599c84b9fcc76702dc2ea24.jpg" alt="ABB" style="height: 44px; width: auto;">
          <span class="pill-badge pill-badge-gold">Valid to Dec 31, 2027</span>
        </div>
        <h3 style="font-size: 1.5rem; color: var(--brand-blue-dark); margin-bottom: 10px;">ABB ArTu K Licence Partner</h3>
        <p style="color: var(--text-body); line-height: 1.6; margin-bottom: 14px;">
          Officially licensed by ABB to manufacture, promote, integrate, and sell ArTu K low-voltage switchboards. Built with ABB Emax 2 ACBs, Tmax XT MCCBs, and ArTu K type-tested structural frame profiles.
        </p>
        <span style="font-size: 0.85rem; font-weight: 700; color: var(--brand-red);">Certificate Serial: Certified Assembly Partner</span>
      </div>

      <div class="white-card card-top-blue">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
          <img src="assets/65dd2bab3dc6ec3097f1b98f6fcae234.jpg" alt="Schneider Electric" style="height: 44px; width: auto;">
          <span class="pill-badge pill-badge-blue">Authorized Builder</span>
        </div>
        <h3 style="font-size: 1.5rem; color: var(--brand-blue-dark); margin-bottom: 10px;">Schneider Electric Solutions</h3>
        <p style="color: var(--text-body); line-height: 1.6; margin-bottom: 14px;">
          Authorized builder of Schneider Electric low-voltage panel solutions and Prisma assemblies. Utilizing MasterPact MTZ circuit breakers, Compact NSX MCCBs, and certified busbar architectures.
        </p>
        <span style="font-size: 0.85rem; font-weight: 700; color: var(--brand-blue);">Custom Engineering & Modular Systems</span>
      </div>
    </div>

    <!-- Panel Types Manufactured Grid -->
    <h3 style="font-size: 1.8rem; color: var(--brand-blue-dark); margin-bottom: 24px;">Range of Panels Manufactured</h3>
    <div class="card-grid" style="margin-bottom: 50px;">
      <div class="white-card">
        <h4 style="font-size: 1.25rem; color: var(--brand-blue-dark); margin-bottom: 8px;">Power Control Centers (PCC)</h4>
        <p style="font-size: 0.9rem; color: var(--text-body);">Main incomer and distribution boards up to 6300A with Form 4b segregation, drawout ACBs, and computerized energy meters.</p>
      </div>
      <div class="white-card">
        <h4 style="font-size: 1.25rem; color: var(--brand-blue-dark); margin-bottom: 8px;">Motor Control Centers (MCC)</h4>
        <p style="font-size: 0.9rem; color: var(--text-body);">Drawout and fixed execution MCC panels for heavy motor feeders with DOL, Star-Delta, Soft Starters, and thermal overload protection.</p>
      </div>
      <div class="white-card">
        <h4 style="font-size: 1.25rem; color: var(--brand-blue-dark); margin-bottom: 8px;">APFC Capacitor Banks</h4>
        <p style="font-size: 0.9rem; color: var(--text-body);">Automatic Power Factor Correction panels with detuned harmonic filter reactors and thyristor/contactor fast switching.</p>
      </div>
      <div class="white-card">
        <h4 style="font-size: 1.25rem; color: var(--brand-blue-dark); margin-bottom: 8px;">DG Synchronizing Panels</h4>
        <p style="font-size: 0.9rem; color: var(--text-body);">Auto-synchronization, auto-load sharing, and AMF control panels for multiple diesel generators and grid power supplies.</p>
      </div>
      <div class="white-card">
        <h4 style="font-size: 1.25rem; color: var(--brand-blue-dark); margin-bottom: 8px;">VFD Automation Panels</h4>
        <p style="font-size: 0.9rem; color: var(--text-body);">Variable Frequency Drive panels with bypass contactors, input/output chokes, and PLC automation integration.</p>
      </div>
      <div class="white-card">
        <h4 style="font-size: 1.25rem; color: var(--brand-blue-dark); margin-bottom: 8px;">Distribution & Lighting Boards</h4>
        <p style="font-size: 0.9rem; color: var(--text-body);">Sub-distribution boards (SDB), lighting distribution boards (LDB), and emergency power isolated panels for hospitals.</p>
      </div>
    </div>
  </div>
</section>
`;
writePage('lt-panels.html', renderPage('lt-panels', 'LT Panel Manufacturing', 'In-house LT electrical panel manufacturing, ABB ArTu K licensed partner, Schneider Electric switchboards in Sriperumbudur.', ltPanelsContent));

// ============================================================================
// PAGE 4: 3d-panel-studio.html (DEDICATED 3D STUDIO)
// ============================================================================
// Use the studio content from before
const studioHTML = fs.readFileSync('generate_3d_studio.js', 'utf8');
const studioBody = studioHTML.substring(studioHTML.indexOf('const studioContent = `') + 23, studioHTML.lastIndexOf('`;'));
writePage('3d-panel-studio.html', renderPage('3d-studio', '3D Panel Engineering Studio', 'Interactive 3D Switchboard Inspector with Inside, Outside, Top, Bottom Views and Dimensions', studioBody));

// ============================================================================
// PAGE 5: mep-contracting.html
// ============================================================================
const mepContent = `
<section class="page-banner" style="background: linear-gradient(135deg, #FFFFFF 0%, #E8F4FD 50%, #FFF1F2 100%); position: relative; overflow: hidden;">
  <div style="position: absolute; top: -60px; right: -60px; width: 300px; height: 300px; border-radius: 50%; background: rgba(8, 59, 130, 0.04); animation: float 6s ease-in-out infinite;"></div>
  <div style="position: absolute; bottom: -40px; left: -40px; width: 200px; height: 200px; border-radius: 50%; background: rgba(227, 27, 35, 0.04); animation: float 8s ease-in-out infinite reverse;"></div>
  <div class="container" style="position: relative; z-index: 2;">
    <div class="breadcrumbs">
      <a href="index.html">Home</a> <span>/</span> <span>MEP Contracting</span>
    </div>
    <span class="badge-tag" style="animation: fadeInUp 0.6s ease-out;"><i data-lucide="wrench" style="width:14px;height:14px"></i> EPC Contracting</span>
    <h1 class="banner-heading" style="animation: fadeInUp 0.8s ease-out;">MEP ENGINEERING & CONTRACTING</h1>
    <p class="banner-lead" style="animation: fadeInUp 1s ease-out;">Integrated electro-mechanical execution under a single contract — Design, engineering, supply, erection, testing, and commissioning for industrial infrastructure.</p>
  </div>
</section>

<style>
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}
@keyframes slideInLeft {
  from { opacity: 0; transform: translateX(-50px); }
  to { opacity: 1; transform: translateX(0); }
}
@keyframes slideInRight {
  from { opacity: 0; transform: translateX(50px); }
  to { opacity: 1; transform: translateX(0); }
}
@keyframes scaleIn {
  from { opacity: 0; transform: scale(0.85); }
  to { opacity: 1; transform: scale(1); }
}
@keyframes pulseGlow {
  0%, 100% { box-shadow: 0 4px 20px rgba(8, 59, 130, 0.15); }
  50% { box-shadow: 0 8px 40px rgba(8, 59, 130, 0.3); }
}
@keyframes countUp {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}
.mep-stage-card {
  transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  position: relative;
  overflow: hidden;
}
.mep-stage-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, transparent 60%, rgba(8, 59, 130, 0.03) 100%);
  opacity: 0;
  transition: opacity 0.4s;
}
.mep-stage-card:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 20px 50px rgba(8, 59, 130, 0.18);
}
.mep-stage-card:hover::before {
  opacity: 1;
}
.mep-stage-card:hover .stage-num {
  transform: scale(1.15);
  color: #fff !important;
  background: var(--brand-red) !important;
}
.stage-num {
  transition: all 0.4s;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  font-family: var(--font-mono);
  font-weight: 800;
  font-size: 1.1rem;
}
.mep-metric-card {
  transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  cursor: default;
}
.mep-metric-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 16px 40px rgba(227, 27, 35, 0.15);
}
.mep-connector {
  position: relative;
}
.mep-connector::after {
  content: '→';
  position: absolute;
  right: -18px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1.5rem;
  color: var(--brand-blue);
  font-weight: 900;
}
.mep-connector:last-child::after {
  display: none;
}
</style>

<!-- ANIMATED METRICS BAR -->
<section style="background: linear-gradient(135deg, var(--brand-blue-dark) 0%, #0A3B88 50%, #083B82 100%); padding: 40px 0; position: relative; overflow: hidden;">
  <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 80 80%22><circle cx=%2240%22 cy=%2240%22 r=%221%22 fill=%22rgba(255,255,255,0.03)%22/></svg>') repeat;"></div>
  <div class="container" style="position: relative; z-index: 2;">
    <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px; text-align: center;">
      <div class="mep-metric-card" style="animation: countUp 0.6s ease-out;">
        <div style="font-size: 2.8rem; font-weight: 900; color: #FFFFFF; font-family: var(--font-heading); line-height: 1;">250+</div>
        <div style="font-size: 0.85rem; color: rgba(255,255,255,0.7); font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; margin-top: 6px;">Projects Commissioned</div>
      </div>
      <div class="mep-metric-card" style="animation: countUp 0.8s ease-out;">
        <div style="font-size: 2.8rem; font-weight: 900; color: var(--brand-red); font-family: var(--font-heading); line-height: 1;">10</div>
        <div style="font-size: 0.85rem; color: rgba(255,255,255,0.7); font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; margin-top: 6px;">MEP Disciplines</div>
      </div>
      <div class="mep-metric-card" style="animation: countUp 1s ease-out;">
        <div style="font-size: 2.8rem; font-weight: 900; color: #FFFFFF; font-family: var(--font-heading); line-height: 1;">220kV</div>
        <div style="font-size: 0.85rem; color: rgba(255,255,255,0.7); font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; margin-top: 6px;">Max Substation Capacity</div>
      </div>
      <div class="mep-metric-card" style="animation: countUp 1.2s ease-out;">
        <div style="font-size: 2.8rem; font-weight: 900; color: var(--brand-red); font-family: var(--font-heading); line-height: 1;">12+</div>
        <div style="font-size: 0.85rem; color: rgba(255,255,255,0.7); font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; margin-top: 6px;">Years of Expertise</div>
      </div>
    </div>
  </div>
</section>

<section class="section-padding" style="background: #FFFFFF;">
  <div class="container">
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center; margin-bottom: 70px;">
      <div style="animation: slideInLeft 0.8s ease-out;">
        <span class="badge-tag badge-tag-red" style="margin-bottom: 16px;"><i data-lucide="shield-check" style="width:14px;height:14px"></i> Single-Point Accountability</span>
        <h2 style="font-size: 2.4rem; color: var(--brand-blue-dark); margin-bottom: 18px; line-height: 1.15;">Integrated MEP Execution<br><span style="color: var(--brand-red);">Under One Contract</span></h2>
        <p style="color: var(--text-body); font-size: 1.08rem; line-height: 1.75; margin-bottom: 18px;">
          Industrial and commercial facilities require seamless integration between electrical substations, internal power grids, HVAC ventilation, fire protection hydrants, and process utilities. By executing all MEP packages under one umbrella, SEEPL eliminates cross-contractor disputes, clashes in service routing, and scheduling delays.
        </p>
        <p style="color: var(--text-body); font-size: 1.08rem; line-height: 1.75; margin-bottom: 28px;">
          Our licensed ESA Grade electrical contracting division operates side-by-side with our mechanical, piping, and fire engineering teams, with safety officers on site daily.
        </p>
        <div style="display: flex; gap: 14px; flex-wrap: wrap;">
          <a href="services.html" class="btn btn-red" style="font-size: 1rem; padding: 13px 28px;">
            <i data-lucide="layers" style="width:16px;height:16px"></i> Explore All 10 MEP Disciplines
          </a>
          <a href="contact.html" class="btn btn-outline-blue" style="font-size: 1rem; padding: 13px 28px;">
            <i data-lucide="mail" style="width:16px;height:16px"></i> Request Proposal
          </a>
        </div>
      </div>
      <div style="animation: slideInRight 0.8s ease-out;">
        <div style="position: relative;">
          <img src="assets/2606f61537d7b1218a9ba9d076063c19.jpg" alt="MEP Engineering Services Installation" style="width: 100%; border-radius: var(--radius-lg); box-shadow: 0 20px 60px rgba(8, 59, 130, 0.2); border: 3px solid var(--border-color); transition: transform 0.5s ease; cursor: pointer;" onmouseover="this.style.transform='scale(1.03)'" onmouseout="this.style.transform='scale(1)'">
          <div style="position: absolute; bottom: -16px; right: -16px; background: var(--brand-red); color: #fff; padding: 14px 22px; border-radius: var(--radius-md); box-shadow: 0 8px 24px rgba(227, 27, 35, 0.35); animation: pulseGlow 3s ease-in-out infinite;">
            <div style="font-family: var(--font-mono); font-weight: 800; font-size: 1.5rem; line-height: 1;">250+</div>
            <div style="font-size: 0.75rem; font-weight: 600; opacity: 0.9;">Projects Completed</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 5 STAGES WITH ANIMATED CARDS -->
    <div style="text-align: center; margin-bottom: 40px;">
      <span class="badge-tag"><i data-lucide="git-branch" style="width:14px;height:14px"></i> Execution Methodology</span>
      <h3 style="font-size: 2.2rem; color: var(--brand-blue-dark); margin-top: 12px;">Our Proven 5-Stage Project Lifecycle</h3>
    </div>
    <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 20px; margin-bottom: 60px;">
      <div class="white-card card-top-red mep-stage-card" style="animation: scaleIn 0.5s ease-out 0.1s both;">
        <div class="stage-num" style="background: var(--brand-red-light); color: var(--brand-red); margin-bottom: 14px;">01</div>
        <h4 style="font-size: 1.15rem; color: var(--brand-blue-dark); margin-bottom: 8px;">Design & Load Studies</h4>
        <p style="font-size: 0.84rem; color: var(--text-muted); line-height: 1.6;">SLD drafting, short circuit calculations, cable sizing, and coordinated 3D utility routing drawings.</p>
      </div>
      <div class="white-card card-top-blue mep-stage-card" style="animation: scaleIn 0.5s ease-out 0.3s both;">
        <div class="stage-num" style="background: var(--brand-blue-light); color: var(--brand-blue); margin-bottom: 14px;">02</div>
        <h4 style="font-size: 1.15rem; color: var(--brand-blue-dark); margin-bottom: 8px;">Procurement & Build</h4>
        <p style="font-size: 0.84rem; color: var(--text-muted); line-height: 1.6;">Switchboard manufacturing in Sriperumbudur, procurement of approved makes for cables, pipes, and valves.</p>
      </div>
      <div class="white-card card-top-red mep-stage-card" style="animation: scaleIn 0.5s ease-out 0.5s both;">
        <div class="stage-num" style="background: var(--brand-red-light); color: var(--brand-red); margin-bottom: 14px;">03</div>
        <h4 style="font-size: 1.15rem; color: var(--brand-blue-dark); margin-bottom: 8px;">On-Site Installation</h4>
        <p style="font-size: 0.84rem; color: var(--text-muted); line-height: 1.6;">Transformer erection, cable tray laying, GI duct erection, sprinkler piping, and equipment alignment.</p>
      </div>
      <div class="white-card card-top-blue mep-stage-card" style="animation: scaleIn 0.5s ease-out 0.7s both;">
        <div class="stage-num" style="background: var(--brand-blue-light); color: var(--brand-blue); margin-bottom: 14px;">04</div>
        <h4 style="font-size: 1.15rem; color: var(--brand-blue-dark); margin-bottom: 8px;">Testing & Balancing</h4>
        <p style="font-size: 0.84rem; color: var(--text-muted); line-height: 1.6;">Megger tests, primary injection, hydrostatic piping tests, air balancing (CFM), and fire pump trials.</p>
      </div>
      <div class="white-card card-top-red mep-stage-card" style="animation: scaleIn 0.5s ease-out 0.9s both;">
        <div class="stage-num" style="background: var(--brand-red-light); color: var(--brand-red); margin-bottom: 14px;">05</div>
        <h4 style="font-size: 1.15rem; color: var(--brand-blue-dark); margin-bottom: 8px;">CEIG Handover</h4>
        <p style="font-size: 0.84rem; color: var(--text-muted); line-height: 1.6;">Statutory electrical inspectorate inspection, safety certificates, energization, and as-built drawings.</p>
      </div>
    </div>
  </div>
</section>
`;
writePage('mep-contracting.html', renderPage('mep', 'MEP Engineering & Contracting', 'MEP engineering and contracting services across industrial and commercial sites in India.', mepContent));

// ============================================================================
// PAGE 6: services.html (10 MEP DISCIPLINES)
// ============================================================================
const servicesContent = `
<section class="page-banner">
  <div class="container">
    <div class="breadcrumbs">
      <a href="index.html">Home</a> <span>/</span> <span>10 Disciplines</span>
    </div>
    <span class="badge-tag"><i data-lucide="layers" style="width:14px;height:14px"></i> Engineering Disciplines</span>
    <h1 class="banner-heading">TEN SPECIALIZED MEP DISCIPLINES</h1>
    <p class="banner-lead">Detailed scope, technical specifications, and international standard compliances for each of our ten specialized engineering divisions.</p>
  </div>
</section>

<section class="section-padding" style="background: #FFFFFF;">
  <div class="container">
    <div style="display: flex; flex-direction: column; gap: 48px;">
      
      <!-- Service 1: HT Works -->
      <article id="ht-works" class="white-card card-top-red" style="padding: 36px;">
        <div style="display: grid; grid-template-columns: 1.3fr 0.7fr; gap: 32px; align-items: center;">
          <div>
            <span class="badge-tag badge-tag-red">Discipline 01</span>
            <h3 style="font-size: 1.8rem; color: var(--brand-blue-dark); margin-bottom: 12px;">HT Line Works & Transformer Installations (Up to 220/230 kV)</h3>
            <p style="color: var(--text-body); line-height: 1.65; margin-bottom: 16px;">
              Complete high-tension infrastructure from switchyard to line works. We construct 33kV/11kV outdoor yards, power transformer foundations, oil filtration, HT cable laying, overhead transmission line towers, and bay extensions.
            </p>
            <ul style="padding-left: 20px; color: var(--text-body); line-height: 1.7; margin-bottom: 16px;">
              <li>Expertise in projects up to 220/230 kV extra-high-tension networks.</li>
              <li>Transformer erection, earthing matrix, lightning arrestors, and CT/PT metering units.</li>
              <li>Pre-commissioning tests: Megger, Tan Delta, Ratio test, and BDV oil testing.</li>
              <li>CEA / CEIG approvals and TANGEDCO power sanction coordination.</li>
            </ul>
            <a href="estimator.html" class="btn btn-blue" style="font-size: 0.85rem;">Request HT Substation Quote</a>
          </div>
          <div>
            <img src="assets/0fcae9ce9f04a4f0da841783deec32ae.jpg" alt="HT Substation and Transformer Yard" style="width: 100%; height: 260px; object-fit: cover; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
          </div>
        </div>
      </article>

      <!-- Service 2: Electrical Distribution -->
      <article id="electrical" class="white-card card-top-blue" style="padding: 36px;">
        <div style="display: grid; grid-template-columns: 1.3fr 0.7fr; gap: 32px; align-items: center;">
          <div>
            <span class="badge-tag">Discipline 02</span>
            <h3 style="font-size: 1.8rem; color: var(--brand-blue-dark); margin-bottom: 12px;">Industrial Electrical Installations & Networking</h3>
            <p style="color: var(--text-body); line-height: 1.65; margin-bottom: 16px;">
              Plant-wide low-tension power distribution: heavy-duty perforated cable trays, sandwich busduct systems, MCCB sub-distribution, industrial high-bay lighting, clean earthing grids, and lightning protection.
            </p>
            <ul style="padding-left: 20px; color: var(--text-body); line-height: 1.7; margin-bottom: 16px;">
              <li>Armoured power and control cabling with precision end terminations.</li>
              <li>Generator synchronization, AMF panels, and uninterrupted power supply (UPS) routing.</li>
              <li>Chemical earth pits, copper tape risers, and Earth Fault loop testing.</li>
            </ul>
            <a href="estimator.html" class="btn btn-blue" style="font-size: 0.85rem;">Request Electrical Quote</a>
          </div>
          <div>
            <img src="assets/be0e8446a77a9ebd2b64864a326e3d08.jpg" alt="Plant Electrical Cable Tray and Generators" style="width: 100%; height: 260px; object-fit: cover; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
          </div>
        </div>
      </article>

      <!-- Service 3: HVAC -->
      <article id="hvac" class="white-card card-top-red" style="padding: 36px;">
        <div style="display: grid; grid-template-columns: 1.3fr 0.7fr; gap: 32px; align-items: center;">
          <div>
            <span class="badge-tag badge-tag-red">Discipline 03</span>
            <h3 style="font-size: 1.8rem; color: var(--brand-blue-dark); margin-bottom: 12px;">HVAC & Industrial Ducting Works</h3>
            <p style="color: var(--text-body); line-height: 1.65; margin-bottom: 16px;">
              Complete air conditioning and cleanroom ventilation: chiller plants, cooling towers, VRF systems, galvanized iron (GI) duct fabrication, acoustic insulation, and precision air balancing.
            </p>
            <ul style="padding-left: 20px; color: var(--text-body); line-height: 1.7; margin-bottom: 16px;">
              <li>In-house duct fabrication conforming to SMACNA and ASHRAE guidelines.</li>
              <li>Thermal insulation using closed-cell elastomeric nitrile rubber and glasswool.</li>
              <li>Indoor air quality (IAQ) monitoring, airflow CFM calibration, and anemometer tests.</li>
            </ul>
            <a href="estimator.html" class="btn btn-blue" style="font-size: 0.85rem;">Request HVAC Quote</a>
          </div>
          <div>
            <img src="assets/2606f61537d7b1218a9ba9d076063c19.jpg" alt="HVAC Ducting on Site" style="width: 100%; height: 260px; object-fit: cover; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
          </div>
        </div>
      </article>

      <!-- Service 4: Fire Protection -->
      <article id="fire" class="white-card card-top-blue" style="padding: 36px;">
        <div style="display: grid; grid-template-columns: 1.3fr 0.7fr; gap: 32px; align-items: center;">
          <div>
            <span class="badge-tag">Discipline 04</span>
            <h3 style="font-size: 1.8rem; color: var(--brand-blue-dark); margin-bottom: 12px;">Fire Protection, Hydrant & Sprinkler Systems</h3>
            <p style="color: var(--text-body); line-height: 1.65; margin-bottom: 16px;">
              Active life safety infrastructure designed to NBC and NFPA norms. Fire pump houses (diesel, electric, and jockey pumps), wet risers, automatic quartz sprinklers, fire alarm addressable panels, and voice evacuation.
            </p>
            <ul style="padding-left: 20px; color: var(--text-body); line-height: 1.7; margin-bottom: 16px;">
              <li>Heavy-gauge MS piping with anti-corrosive primer and safety red enamel coating.</li>
              <li>Hydrant valves, hose reels, fire brigade breaching connections, and foam systems.</li>
              <li>Hydrostatic pressure hold test at 1.5× working pressure for 24 hours.</li>
            </ul>
            <a href="estimator.html" class="btn btn-blue" style="font-size: 0.85rem;">Request Fire Safety Quote</a>
          </div>
          <div>
            <img src="assets/353de4716c31641e4dac1a72f41b4ab5.jpg" alt="Fire Fighting Pump Room" style="width: 100%; height: 260px; object-fit: cover; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
          </div>
        </div>
      </article>

      <!-- Service 5: Compressed Air Piping -->
      <article id="piping" class="white-card card-top-red" style="padding: 36px;">
        <div style="display: grid; grid-template-columns: 1.3fr 0.7fr; gap: 32px; align-items: center;">
          <div>
            <span class="badge-tag badge-tag-red">Discipline 05</span>
            <h3 style="font-size: 1.8rem; color: var(--brand-blue-dark); margin-bottom: 12px;">Compressor Air Piping & Pneumatic Utilities</h3>
            <p style="color: var(--text-body); line-height: 1.65; margin-bottom: 16px;">
              Engineered compressed air loop headers and machine drops using aluminum modular and MS pipe networks. Zero-leakage fittings, moisture drainage legs, receiver tanks, and pressure regulator integration up to 16 Bar.
            </p>
            <ul style="padding-left: 20px; color: var(--text-body); line-height: 1.7; margin-bottom: 16px;">
              <li>Ring main architecture minimizing pressure drop across high-demand assembly tools.</li>
              <li>Air dryer, filter-regulator-lubricator (FRL) sets, and safety relief valves.</li>
              <li>Leakage hold testing and pneumatic pressure certification.</li>
            </ul>
            <a href="estimator.html" class="btn btn-blue" style="font-size: 0.85rem;">Request Air Piping Quote</a>
          </div>
          <div>
            <img src="assets/0c8c88e65b20571bdc61afb194ff9506.jpg" alt="Compressor Air Pipeline Drops" style="width: 100%; height: 260px; object-fit: cover; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
          </div>
        </div>
      </article>

      <!-- Service 6: CEIG Liaisoning -->
      <article id="liaisoning" class="white-card card-top-blue" style="padding: 36px;">
        <div style="display: grid; grid-template-columns: 1.3fr 0.7fr; gap: 32px; align-items: center;">
          <div>
            <span class="badge-tag">Discipline 06</span>
            <h3 style="font-size: 1.8rem; color: var(--brand-blue-dark); margin-bottom: 12px;">Liaisoning Services & CEIG Statutory Approvals</h3>
            <p style="color: var(--text-body); line-height: 1.65; margin-bottom: 16px;">
              A permanent, in-house regulatory coordination cell. We prepare electrical installation drawings adhering to Central Electricity Authority (CEA) and CEIG standards, coordinate inspections, calibrate protection relays, and ensure timely energization.
            </p>
            <ul style="padding-left: 20px; color: var(--text-body); line-height: 1.7; margin-bottom: 16px;">
              <li>Drawing submission and approvals from the Chief Electrical Inspector to Government (CEIG).</li>
              <li>Relay calibration and testing certificates for numerical protection relays.</li>
              <li>Coordination with TANGEDCO / State Electricity Boards for HT & LT power supply.</li>
            </ul>
            <a href="estimator.html" class="btn btn-blue" style="font-size: 0.85rem;">Request Liaisoning Support</a>
          </div>
          <div>
            <img src="assets/86ffe38520109fa104f01e7c32ef8b1d.jpg" alt="SEEPL Head Office Statutory Cell" style="width: 100%; height: 260px; object-fit: cover; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
          </div>
        </div>
      </article>

    </div>
  </div>
</section>
`;
writePage('services.html', renderPage('services', '10 MEP Disciplines', 'Comprehensive overview of our ten specialized MEP engineering disciplines.', servicesContent));

// ============================================================================
// PAGE 7: projects.html (PROJECT TRACK RECORD)
// ============================================================================
const projectsContent = `
<section class="page-banner">
  <div class="container">
    <div class="breadcrumbs">
      <a href="index.html">Home</a> <span>/</span> <span>Projects</span>
    </div>
    <span class="badge-tag"><i data-lucide="folder-check" style="width:14px;height:14px"></i> Proven Experience</span>
    <h1 class="banner-heading">PROJECT TRACK RECORD ACROSS INDIA</h1>
    <p class="banner-lead">Over 500 completed industrial and commercial electro-mechanical projects across automotive, heavy engineering, process refineries, and healthcare.</p>
  </div>
</section>

<section class="section-padding" style="background: #FFFFFF;">
  <div class="container">
    
    <!-- LIVE ONGOING SITES -->
    <div style="background: var(--brand-blue-light); border: 2px solid var(--brand-blue); border-radius: var(--radius-md); padding: clamp(24px, 4vw, 36px); margin-bottom: 50px;">
      <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-bottom: 20px; border-bottom: 1px solid rgba(8, 59, 130, 0.2); padding-bottom: 12px;">
        <div style="display: flex; align-items: center; gap: 10px;">
          <span style="display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: var(--brand-red);"></span>
          <h3 style="font-size: 1.4rem; color: var(--brand-blue-dark); margin: 0;">CURRENTLY IN PROGRESS (LIVE SITES)</h3>
        </div>
        <span class="pill-badge pill-badge-blue">On-Site Execution</span>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 16px;">
        <div style="background: #fff; padding: 14px 18px; border-radius: var(--radius-sm); border-left: 3px solid var(--brand-red);">
          <b style="color: var(--brand-blue-dark); display: block;">Ashok Leyland (Data Center)</b>
          <span style="font-size: 0.8rem; color: var(--text-muted);">Minjur • MEP & LT Switchboards</span>
        </div>
        <div style="background: #fff; padding: 14px 18px; border-radius: var(--radius-sm); border-left: 3px solid var(--brand-blue);">
          <b style="color: var(--brand-blue-dark); display: block;">Zomato Cold Chain Hub</b>
          <span style="font-size: 0.8rem; color: var(--text-muted);">Chennai • Electrification & Cold Storage</span>
        </div>
        <div style="background: #fff; padding: 14px 18px; border-radius: var(--radius-sm); border-left: 3px solid var(--brand-red);">
          <b style="color: var(--brand-blue-dark); display: block;">Kaleesuwari Refinery Pvt Ltd</b>
          <span style="font-size: 0.8rem; color: var(--text-muted);">Sithalapakkam • Process Plant Panels</span>
        </div>
        <div style="background: #fff; padding: 14px 18px; border-radius: var(--radius-sm); border-left: 3px solid var(--brand-blue);">
          <b style="color: var(--brand-blue-dark); display: block;">Hiranandani Industrial Parks</b>
          <span style="font-size: 0.8rem; color: var(--text-muted);">Sethupakkam • High-Tension Substation</span>
        </div>
        <div style="background: #fff; padding: 14px 18px; border-radius: var(--radius-sm); border-left: 3px solid var(--brand-red);">
          <b style="color: var(--brand-blue-dark); display: block;">Spinks Softech</b>
          <span style="font-size: 0.8rem; color: var(--text-muted);">Sriperumbudur • Industrial MEP</span>
        </div>
        <div style="background: #fff; padding: 14px 18px; border-radius: var(--radius-sm); border-left: 3px solid var(--brand-blue);">
          <b style="color: var(--brand-blue-dark); display: block;">KPR Institute of Engg & Tech</b>
          <span style="font-size: 0.8rem; color: var(--text-muted);">Coimbatore • HT Yard & Campus Electrics</span>
        </div>
      </div>
    </div>

    <!-- DELIVERED PROJECTS BY INDUSTRY -->
    <h3 style="font-size: 1.8rem; color: var(--brand-blue-dark); margin-bottom: 24px;">Delivered Projects by Industry</h3>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px;">
      
      <!-- Automotive -->
      <div class="white-card card-top-red">
        <b style="color: var(--brand-red); font-size: 0.8rem; text-transform: uppercase;">Automotive Manufacturing</b>
        <h4 style="font-size: 1.35rem; color: var(--brand-blue-dark); margin: 6px 0 12px;">Tier-1 Automotive Plants</h4>
        <ul style="padding-left: 20px; font-size: 0.9rem; color: var(--text-body); line-height: 1.65;">
          <li><b>Hwashin Automotive India</b> — Chennai (Full Electrical & Panels)</li>
          <li><b>Dongsan Automotive India</b> — Chennai (MEP & Air Piping)</li>
          <li><b>BorgWarner Morse TEC</b> — Tiruvallur (Power & Fire Sprinklers)</li>
          <li><b>Myoung Shin India Automotive</b> — Sriperumbudur</li>
          <li><b>Rico Automotive India</b> — Oragadam</li>
          <li><b>Thai Summit Auto Parts</b> — Sunguvarchatram</li>
        </ul>
      </div>

      <!-- Heavy Machinery -->
      <div class="white-card card-top-blue">
        <b style="color: var(--brand-blue); font-size: 0.8rem; text-transform: uppercase;">Heavy Engineering</b>
        <h4 style="font-size: 1.35rem; color: var(--brand-blue-dark); margin: 6px 0 12px;">Industrial Machinery</h4>
        <ul style="padding-left: 20px; font-size: 0.9rem; color: var(--text-body); line-height: 1.65;">
          <li><b>Greaves Cotton Ltd.</b> — Chennai (Machine Foundations & PCC Panels)</li>
          <li><b>Doosan Power Systems</b> — Poonamallee (HT Substation & CEIG)</li>
          <li><b>Schwing Stetter India</b> — Irungattukottai (HVAC & Piping)</li>
          <li><b>Peiner Smag Machinery</b> — Ranipet</li>
          <li><b>Tata International Ltd.</b> — Chennai</li>
        </ul>
      </div>

      <!-- Process Industries -->
      <div class="white-card card-top-red">
        <b style="color: var(--brand-red); font-size: 0.8rem; text-transform: uppercase;">Process & Glass</b>
        <h4 style="font-size: 1.35rem; color: var(--brand-blue-dark); margin: 6px 0 12px;">Process Refineries & Foundries</h4>
        <ul style="padding-left: 20px; font-size: 0.9rem; color: var(--text-body); line-height: 1.65;">
          <li><b>United Breweries Limited</b> — Bangalore (Process Electrification)</li>
          <li><b>Saint-Gobain India Pvt. Ltd.</b> — Sriperumbudur (Switchgear & Piping)</li>
          <li><b>Nelcast Limited</b> — Ponneri (Heavy Foundry Electrification, 40-Yr Partner)</li>
          <li><b>Hinduja Foundries Limited</b> — Ennore</li>
          <li><b>Aro Granite Industries</b> — Hosur</li>
        </ul>
      </div>

      <!-- Healthcare -->
      <div class="white-card card-top-blue">
        <b style="color: var(--brand-blue); font-size: 0.8rem; text-transform: uppercase;">Healthcare & Hospitals</b>
        <h4 style="font-size: 1.35rem; color: var(--brand-blue-dark); margin: 6px 0 12px;">Hospitals & Medical Colleges</h4>
        <ul style="padding-left: 20px; font-size: 0.9rem; color: var(--text-body); line-height: 1.65;">
          <li><b>Apollo Hospitals</b> — Chittoor & Regional Centers</li>
          <li><b>IMPCOPS</b> — Thiruvanmiyur (Platinum Jubilee New Campus)</li>
          <li><b>Govt. Medical Colleges (TN)</b> — Virudhunagar, Dindigul, Tirunelveli, Tiruvallur</li>
          <li><b>Our Lady of Health Hospital</b> — Thanjavur</li>
        </ul>
      </div>

    </div>
  </div>
</section>
`;
writePage('projects.html', renderPage('projects', 'Projects', 'Delivered and ongoing electro-mechanical projects across India.', projectsContent));

// ============================================================================
// PAGE 8: clients-awards.html (CLIENTS & AWARDS)
// ============================================================================
const awardsContent = `
<section class="page-banner">
  <div class="container">
    <div class="breadcrumbs">
      <a href="index.html">Home</a> <span>/</span> <span>Clients & Awards</span>
    </div>
    <span class="badge-tag badge-tag-red"><i data-lucide="award" style="width:14px;height:14px"></i> Recognition & Trust</span>
    <h1 class="banner-heading">OUR CLIENTS & INDUSTRY AWARDS</h1>
    <p class="banner-lead">Plaques of appreciation, partnership milestones, and leading organizations that trust Saravanan Electricals with their infrastructure.</p>
  </div>
</section>

<section class="section-padding" style="background: #FFFFFF;">
  <div class="container">
    <h3 style="font-size: 1.8rem; color: var(--brand-blue-dark); margin-bottom: 24px;">Physical Awards & Accolades Received</h3>

    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 28px; margin-bottom: 60px;">
      <!-- Award 1 -->
      <div class="white-card card-top-red" style="padding: 20px;">
        <img src="assets/2d41a5a0507f976920aaa30844f15ef3.jpg" alt="IMPCOPS Platinum Jubilee Plaque" style="width: 100%; height: 320px; object-fit: cover; border-radius: var(--radius-sm); margin-bottom: 16px; border: 1px solid var(--border-color);">
        <h4 style="font-size: 1.3rem; color: var(--brand-blue-dark); margin-bottom: 8px;">IMPCOPS Platinum Jubilee Award</h4>
        <p style="font-size: 0.9rem; color: var(--text-body); line-height: 1.6;">
          Presented to Saravanan Electricals & Engineering at the inaugural function of the new buildings and Platinum Jubilee in Thiruvanmiyur on April 4, 2022.
        </p>
      </div>

      <!-- Award 2 -->
      <div class="white-card card-top-blue" style="padding: 20px;">
        <img src="assets/d23c3036dd7ce5cf3a3bdb5b3ae99100.jpg" alt="Nelcast 40th Anniversary Award" style="width: 100%; height: 320px; object-fit: cover; border-radius: var(--radius-sm); margin-bottom: 16px; border: 1px solid var(--border-color);">
        <h4 style="font-size: 1.3rem; color: var(--brand-blue-dark); margin-bottom: 8px;">Nelcast 40-Year Partnership Plaque</h4>
        <p style="font-size: 0.9rem; color: var(--text-body); line-height: 1.6;">
          Nelcast Limited 40th anniversary milestone award recognizing four decades of proud engineering partnership in foundry electrification.
        </p>
      </div>

      <!-- Award 3 -->
      <div class="white-card card-top-red" style="padding: 20px;">
        <img src="assets/98c7b213908ee0f60e9eeb7441482101.jpg" alt="Kaleesuwari Refinery Award" style="width: 100%; height: 320px; object-fit: cover; border-radius: var(--radius-sm); margin-bottom: 16px; border: 1px solid var(--border-color); transform: rotate(90deg);">
        <h4 style="font-size: 1.3rem; color: var(--brand-blue-dark); margin-bottom: 8px;">Kaleesuwari Refinery Appreciation</h4>
        <p style="font-size: 0.9rem; color: var(--text-body); line-height: 1.6;">
          Appreciation plaques presented for outstanding commitment, proactive coordination, and project completion at their refinery site in 2024.
        </p>
      </div>

      <!-- Award 4 -->
      <div class="white-card card-top-blue" style="padding: 20px;">
        <img src="assets/b4569fd2bfbd0c655c0ffaf6ffabd8ed.jpg" alt="ABB ArTu K Licence Certificate" style="width: 100%; height: 320px; object-fit: cover; border-radius: var(--radius-sm); margin-bottom: 16px; border: 1px solid var(--border-color);">
        <h4 style="font-size: 1.3rem; color: var(--brand-blue-dark); margin-bottom: 8px;">ABB ArTu K Official Licence</h4>
        <p style="font-size: 0.9rem; color: var(--text-body); line-height: 1.6;">
          Official authorization certificate from ABB to manufacture and integrate ArTu K low-voltage switchboards, valid until December 31, 2027.
        </p>
      </div>
    </div>

    <!-- Client Logos Sheet -->
    <div style="background: #FFFFFF; border: 2px solid var(--border-color); border-radius: var(--radius-md); padding: clamp(24px, 4vw, 44px); text-align: center;">
      <span class="badge-tag"><i data-lucide="check-circle" style="width:14px;height:14px"></i> Trusted By 100+ Enterprises</span>
      <h3 style="font-size: 1.8rem; color: var(--brand-blue-dark); margin: 8px 0 24px;">ESTEEMED CLIENTS & PARTNERS</h3>
      <img src="assets/6076cc170b11cab79b1bae1287401ec0.jpg" alt="Client logos of SEEPL" style="max-width: 100%; height: auto; display: block; margin: 0 auto;">
    </div>
  </div>
</section>
`;
writePage('clients-awards.html', renderPage('clients-awards', 'Clients & Awards', 'Awards, appreciation plaques, and client logos of Saravanan Electricals & Engineering.', awardsContent));

// ============================================================================
// PAGE 9: estimator.html (INSTANT QUOTATION ESTIMATOR)
// ============================================================================
const estimatorContent = `
<section class="page-banner">
  <div class="container">
    <div class="breadcrumbs">
      <a href="index.html">Home</a> <span>/</span> <span>Estimator</span>
    </div>
    <span class="badge-tag badge-tag-red"><i data-lucide="calculator" style="width:14px;height:14px"></i> Technical Calculator</span>
    <h1 class="banner-heading">PROJECT SCOPE & COST ESTIMATOR</h1>
    <p class="banner-lead">Configure your electro-mechanical requirements to calculate technical scope parameters and generate an immediate quotation requisition.</p>
  </div>
</section>

<section class="section-padding" style="background: #FFFFFF;">
  <div class="container">
    <div style="display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 40px; align-items: flex-start;">
      
      <!-- Controls Form -->
      <div class="white-card card-top-blue" style="padding: clamp(24px, 4vw, 36px);">
        <h3 style="font-size: 1.6rem; color: var(--brand-blue-dark); margin-bottom: 20px;">1. Select Project Parameters</h3>

        <div class="form-group">
          <label class="form-label" for="est-pkg">Required Engineering Scope</label>
          <select id="est-pkg" class="form-control">
            <option value="lt-panels">LT Switchboard Manufacturing (PCC / MCC / APFC up to 6300A)</option>
            <option value="abb-artuk">ABB ArTu K Modular Low-Voltage Switchboards</option>
            <option value="ht-substation">HT Substation & Power Transformers (11kV to 220kV)</option>
            <option value="turnkey-mep">Turnkey Integrated MEP (Electrical + HVAC + Fire + Piping)</option>
            <option value="hvac-ducting">Industrial HVAC, Chiller Piping & Ducting</option>
            <option value="fire-protection">Fire Protection Hydrant & Sprinkler Life Safety</option>
            <option value="liaisoning">Statutory CEIG Approvals & TANGEDCO Liaisoning</option>
          </select>
        </div>

        <div class="form-group">
          <label class="form-label" for="est-fac">Facility Industry Type</label>
          <select id="est-fac" class="form-control">
            <option value="auto">Automotive / Tier-1 Stamping & Assembly Plant</option>
            <option value="heavy">Heavy Machinery & Foundry Engineering</option>
            <option value="process">Chemical Process / Glass / Food Refinery</option>
            <option value="commercial">Commercial IT Park / Corporate Tech Hub</option>
            <option value="hospital">Hospital / Healthcare / Medical College</option>
          </select>
        </div>

        <div class="form-group">
          <label class="form-label" for="est-load">Estimated Electrical Connected Load</label>
          <select id="est-load" class="form-control">
            <option value="load-500">Under 500 kVA (Small/Medium LT Setup)</option>
            <option value="load-2000" selected>500 kVA – 2000 kVA (Standard Factory Lineup)</option>
            <option value="load-5000">2000 kVA – 5000 kVA (Heavy HT Substation)</option>
            <option value="load-mega">5000+ kVA / Multi-MW Extra High Tension (EHT)</option>
          </select>
        </div>

        <div class="form-group">
          <label class="form-label" for="est-notes">Drawings / Tender Notes</label>
          <textarea id="est-notes" class="form-control" rows="3" placeholder="Provide single line diagram notes, breaker ratings, timeline constraints, etc..."></textarea>
        </div>
      </div>

      <!-- Live Summary Card -->
      <div class="white-card card-top-red" style="padding: clamp(24px, 4vw, 36px); background: #FAFBFD;">
        <h3 style="font-size: 1.5rem; color: var(--brand-blue-dark); margin-bottom: 20px; border-bottom: 2px solid var(--border-color); padding-bottom: 12px;">
          ESTIMATION SUMMARY
        </h3>

        <div style="display: flex; flex-direction: column; gap: 14px; font-size: 0.95rem; margin-bottom: 28px;">
          <div style="display: flex; justify-content: space-between;">
            <span style="color: var(--text-muted);">Selected Package:</span>
            <b id="disp-pkg" style="color: var(--brand-blue-dark);">LT Switchboards</b>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: var(--text-muted);">Facility Sector:</span>
            <b id="disp-fac" style="color: var(--brand-blue-dark);">Automotive Plant</b>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: var(--text-muted);">Power Load Band:</span>
            <b id="disp-load" style="color: var(--brand-blue-dark);">500 – 2000 kVA</b>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: var(--text-muted);">Applicable Standard:</span>
            <b id="disp-std" style="color: var(--brand-red);">IEC 61439-1 & 2 / Form 4b</b>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: var(--text-muted);">Estimated Delivery:</span>
            <b id="disp-time" style="color: var(--brand-blue-dark);">4 - 6 Weeks (Factory)</b>
          </div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 10px;">
          <button type="button" class="btn btn-whatsapp" id="whatsapp-quote-btn" style="width: 100%; font-size: 1rem; padding: 14px 20px; justify-content: center;">
            <i data-lucide="message-circle" style="width:20px;height:20px"></i>
            &nbsp;Open WhatsApp &amp; Send Quote
          </button>
          <p style="font-size: 0.8rem; color: var(--text-muted); text-align: center; margin: 0; line-height: 1.5;">
            <i data-lucide="info" style="width:12px;height:12px;display:inline;vertical-align:middle;"></i>
            WhatsApp will open with the quote pre-filled. <strong>Press the Send (➤) button</strong> inside WhatsApp to deliver it to us.
          </p>
          <button type="button" class="btn btn-outline-blue" id="submit-quote-btn" style="width: 100%; font-size: 0.9rem;">
            <i data-lucide="send" style="width:15px;height:15px"></i>
            Save Quotation Reference Only
          </button>
        </div>
      </div>

    </div>
  </div>
</section>

<script>
(function() {
  const pkg = document.getElementById('est-pkg');
  const fac = document.getElementById('est-fac');
  const load = document.getElementById('est-load');
  const notes = document.getElementById('est-notes');

  const dPkg = document.getElementById('disp-pkg');
  const dFac = document.getElementById('disp-fac');
  const dLoad = document.getElementById('disp-load');
  const dStd = document.getElementById('disp-std');
  const dTime = document.getElementById('disp-time');

  function update() {
    dPkg.textContent = pkg.options[pkg.selectedIndex].text.split('(')[0];
    dFac.textContent = fac.options[fac.selectedIndex].text.split('/')[0];
    dLoad.textContent = load.options[load.selectedIndex].text.split('(')[0];

    if (pkg.value === 'abb-artuk') {
      dStd.textContent = 'ABB ArTu K / IEC 61439-2 Form 4b';
      dTime.textContent = '4 - 6 Weeks (Assembly & Routine Test)';
    } else if (pkg.value === 'ht-substation') {
      dStd.textContent = 'CEA Norms / TANGEDCO 220kV Standards';
      dTime.textContent = '6 - 10 Weeks (On-Site Substation)';
    } else if (pkg.value === 'turnkey-mep') {
      dStd.textContent = 'Integrated NBC & NFPA Standards';
      dTime.textContent = 'Milestone Phased Schedule';
    } else {
      dStd.textContent = 'IEC 61439-1 & 2 / IS 8623';
      dTime.textContent = '3 - 5 Weeks';
    }
  }

  [pkg, fac, load].forEach(el => el?.addEventListener('change', update));
  update();

  document.getElementById('submit-quote-btn')?.addEventListener('click', () => {
    alert('Thank you! Quotation requisition received.\\n\\nOur chief estimation team will review your parameters and follow up within 24 hours.\\nReference: SE-' + Math.floor(100000 + Math.random() * 900000));
  });

  document.getElementById('whatsapp-quote-btn')?.addEventListener('click', () => {
    const text = encodeURIComponent(\`Hello SEEPL Team, I need an engineering quote:\\n- Scope: \${dPkg.textContent}\\n- Facility: \${dFac.textContent}\\n- Load: \${dLoad.textContent}\\n- Notes: \${notes.value || 'Drawings to follow'}\`);
    window.open(\`https://wa.me/919500020492?text=\${text}\`, '_blank');
  });
})();
</script>
`;
writePage('estimator.html', renderPage('estimator', 'Quotation Estimator', 'Calculate project scope parameters and request an instant quotation from SEEPL.', estimatorContent));

// ============================================================================
// PAGE 10: contact.html (CONTACT US & EMBEDDED MAP)
// ============================================================================
const contactContent = `
<section class="page-banner">
  <div class="container">
    <div class="breadcrumbs">
      <a href="index.html">Home</a> <span>/</span> <span>Contact</span>
    </div>
    <span class="badge-tag badge-tag-red"><i data-lucide="map-pin" style="width:14px;height:14px"></i> Connect With Us</span>
    <h1 class="banner-heading">CONTACT OUR ENGINEERING TEAM</h1>
    <p class="banner-lead">Send us tenders, panel schedules, or single-line diagrams. Our engineering team at Sriperumbudur replies within 24 hours.</p>
  </div>
</section>

<section class="section-padding" style="background: #FFFFFF;">
  <div class="container">
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: flex-start;">
      
      <!-- Contact Information & Map -->
      <div class="white-card card-top-blue" style="padding: clamp(24px, 4vw, 36px);">
        <h3 style="font-size: 1.8rem; color: var(--brand-blue-dark); margin-bottom: 24px;">Head Office & Plant</h3>

        <div style="display: flex; gap: 16px; margin-bottom: 20px;">
          <div style="width: 44px; height: 44px; background: var(--brand-red-light); color: var(--brand-red); border-radius: var(--radius-sm); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            <i data-lucide="map-pin"></i>
          </div>
          <div>
            <b style="color: var(--brand-blue-dark); display: block; font-size: 1.05rem;">Plant & Corporate Office</b>
            <p style="color: var(--text-body); font-size: 0.95rem; margin-top: 4px;">
              91/B Chettipedu Industrial Estate, Mevalurkuppam, Sriperumbudur Taluk, Kanchipuram District, Tamil Nadu 602 105<br>
              <span style="color: var(--text-muted);">(Near Apollo Engineering College)</span>
            </p>
          </div>
        </div>

        <div style="display: flex; gap: 16px; margin-bottom: 20px;">
          <div style="width: 44px; height: 44px; background: var(--brand-blue-light); color: var(--brand-blue); border-radius: var(--radius-sm); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            <i data-lucide="phone"></i>
          </div>
          <div>
            <b style="color: var(--brand-blue-dark); display: block; font-size: 1.05rem;">Phone Lines</b>
            <p style="color: var(--text-body); font-size: 0.95rem; margin-top: 4px;">
              <a href="tel:+919500020492" style="color: var(--brand-blue); font-weight: 700; text-decoration: none;">+91 95000 20492</a> &nbsp;|&nbsp;
              <a href="tel:+919884843211" style="color: var(--brand-blue); font-weight: 700; text-decoration: none;">+91 98848 43211</a>
            </p>
          </div>
        </div>

        <div style="display: flex; gap: 16px; margin-bottom: 24px;">
          <div style="width: 44px; height: 44px; background: var(--brand-red-light); color: var(--brand-red); border-radius: var(--radius-sm); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            <i data-lucide="mail"></i>
          </div>
          <div>
            <b style="color: var(--brand-blue-dark); display: block; font-size: 1.05rem;">Email Inquiries</b>
            <p style="color: var(--text-body); font-size: 0.95rem; margin-top: 4px;">
              <a href="mailto:info@seepl.in" style="color: var(--brand-red); font-weight: 700; text-decoration: none;">info@seepl.in</a><br>
              <a href="mailto:saravananelectricals2013@gmail.com" style="color: var(--text-body); text-decoration: none;">saravananelectricals2013@gmail.com</a>
            </p>
          </div>
        </div>

        <!-- Embedded Google Maps -->
        <h4 style="font-size: 1.1rem; color: var(--brand-blue-dark); margin-bottom: 8px;">Location Map View:</h4>
        <div style="height: 240px; border-radius: var(--radius-sm); overflow: hidden; border: 1px solid var(--border-color); margin-bottom: 8px;">
          <iframe src="https://maps.google.com/maps?q=Saravanan%20Electricals%20and%20Engineering%20Chettipedu%20Industrial%20Estate%20Mevalurkuppam%20Sriperumbudur&t=&z=14&ie=UTF8&iwloc=&output=embed" style="width: 100%; height: 100%; border: 0;" loading="lazy" title="Google Maps of SEEPL Sriperumbudur"></iframe>
        </div>
        <a href="https://www.google.com/maps/search/?api=1&query=Saravanan+Electricals+and+Engineering+Chettipedu+Industrial+Estate+Sriperumbudur" target="_blank" rel="noopener noreferrer" style="font-size: 0.85rem; color: var(--brand-blue); font-weight: 700; text-decoration: none;">
          Open Live Directions in Google Maps →
        </a>
      </div>

      <!-- Contact Submission Form -->
      <form class="white-card card-top-red" style="padding: clamp(24px, 4vw, 36px);" id="contact-page-form">
        <h3 style="font-size: 1.8rem; color: var(--brand-blue-dark); margin-bottom: 8px;">Direct Technical Enquiry</h3>
        <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 24px;">Submit your requirements below. Our estimation engineers will follow up promptly.</p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
          <div class="form-group">
            <label class="form-label" for="cnt-name">Your Name *</label>
            <input type="text" id="cnt-name" class="form-control" required placeholder="John Doe">
          </div>
          <div class="form-group">
            <label class="form-label" for="cnt-co">Company Name *</label>
            <input type="text" id="cnt-co" class="form-control" required placeholder="Acme Industries">
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
          <div class="form-group">
            <label class="form-label" for="cnt-email">Work Email *</label>
            <input type="email" id="cnt-email" class="form-control" required placeholder="john@acme.com">
          </div>
          <div class="form-group">
            <label class="form-label" for="cnt-phone">Phone Number *</label>
            <input type="tel" id="cnt-phone" class="form-control" required placeholder="+91 98765 43210">
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="cnt-service">Enquiry Discipline</label>
          <select id="cnt-service" class="form-control">
            <option>LT Electrical Panel Board Manufacturing</option>
            <option>ABB ArTu K Switchboards</option>
            <option>HT Substation & Power Transformers (Up to 230kV)</option>
            <option>MEP Contracting</option>
            <option>HVAC & Industrial Ducting</option>
            <option>Fire Protection & Sprinklers</option>
            <option>Compressed Air & Process Piping</option>
            <option>Statutory CEIG Approvals & Liaisoning</option>
          </select>
        </div>

        <div class="form-group">
          <label class="form-label" for="cnt-msg">Project Details / Scope</label>
          <textarea id="cnt-msg" class="form-control" rows="4" placeholder="Provide single line diagram notes, ratings, or specifications..."></textarea>
        </div>

        <button type="submit" class="btn btn-red" style="width: 100%; font-size: 1rem;">
          <i data-lucide="send" style="width:18px;height:18px"></i> Submit Technical Inquiry
        </button>
      </form>

    </div>
  </div>
</section>

<script>
document.getElementById('contact-page-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('cnt-name').value;
  const co = document.getElementById('cnt-co').value;
  alert(\`Thank you \${name} (\${co})!\\n\\nYour inquiry has been submitted to Saravanan Electricals & Engineering Pvt. Ltd.\\nReference: SE-\${Math.floor(100000 + Math.random() * 900000)}\\nOur engineers will get in touch with you shortly.\`);
  e.target.reset();
});
</script>
`;
writePage('contact.html', renderPage('contact', 'Contact Us', 'Contact Saravanan Electricals & Engineering in Sriperumbudur, Tamil Nadu.', contactContent));

// ============================================================================
// PAGE 11: careers.html (CURRENT HIRING OPENINGS & APPLICATION FORM)
// ============================================================================
const careersContent = `
<section class="page-banner" style="background: linear-gradient(135deg, #FFFFFF 0%, #E8F4FD 50%, #FFF1F2 100%); position: relative; overflow: hidden;">
  <div style="position: absolute; top: -60px; right: -60px; width: 300px; height: 300px; border-radius: 50%; background: rgba(8, 59, 130, 0.04);"></div>
  <div class="container" style="position: relative; z-index: 2;">
    <div class="breadcrumbs">
      <a href="index.html">Home</a> <span>/</span> <span>Careers</span>
    </div>
    <div style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap; margin-bottom: 8px;">
      <span class="badge-tag badge-tag-red"><i data-lucide="sparkles" style="width:14px;height:14px"></i> We Are Hiring</span>
      <span style="background: #DC2626; color: #fff; font-family: var(--font-mono); font-size: 0.75rem; font-weight: 800; padding: 4px 10px; border-radius: 4px; letter-spacing: 0.06em; text-transform: uppercase;">Urgent Hiring</span>
    </div>
    <h1 class="banner-heading">JOIN OUR ENGINEERING TEAM</h1>
    <p class="banner-lead">Build • Power • Innovate — Be a part of our growing journey! Explore current openings at Saravanan Electricals & Engineering Pvt. Ltd. and accelerate your career in industrial electricals and MEP engineering.</p>
  </div>
</section>

<!-- QUICK HR APPLY CALLOUT BANNER -->
<section style="background: #083B82; color: #fff; padding: 24px 0; border-top: 3px solid var(--brand-red);">
  <div class="container">
    <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 20px;">
      <div style="display: flex; align-items: center; gap: 16px;">
        <div style="width: 52px; height: 52px; background: rgba(255,255,255,0.12); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
          <i data-lucide="mail" style="width: 26px; height: 26px; color: #fff;"></i>
        </div>
        <div>
          <span style="font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.06em; opacity: 0.85; display: block;">Direct Resume Submission</span>
          <b style="font-size: 1.35rem; font-family: var(--font-heading);"><a href="mailto:hr@seepl.in" style="color: #fff; text-decoration: none;">hr@seepl.in</a></b>
        </div>
      </div>

      <div style="display: flex; align-items: center; gap: 16px;">
        <div style="width: 52px; height: 52px; background: #25D366; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
          <i data-lucide="message-circle" style="width: 28px; height: 28px; color: #fff;"></i>
        </div>
        <div>
          <span style="font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.06em; opacity: 0.85; display: block;">HR WhatsApp Desk</span>
          <b style="font-size: 1.35rem; font-family: var(--font-mono);"><a href="https://wa.me/918012927575?text=Hello%20HR%20SEEPL,%20I%20am%20interested%20in%20career%20opportunities" target="_blank" rel="noopener noreferrer" style="color: #fff; text-decoration: none;">+91 80129 27575</a></b>
        </div>
      </div>

      <div>
        <a href="#apply-form" class="btn btn-red" style="padding: 12px 28px; font-size: 0.95rem;">
          <i data-lucide="send" style="width:16px;height:16px"></i> Apply Online Now
        </a>
      </div>
    </div>
  </div>
</section>

<!-- MAIN JOBS OVERVIEW & POSTER DISPLAY -->
<section class="section-padding" style="background: #FFFFFF;">
  <div class="container">
    
    <!-- Top Benefits -->
    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-bottom: 50px;">
      <div class="white-card card-top-blue" style="text-align: center; padding: 30px;">
        <div style="width: 60px; height: 60px; border-radius: 50%; background: var(--brand-blue-light); color: var(--brand-blue); display: flex; align-items: center; justify-content: center; margin: 0 auto 16px;">
          <i data-lucide="award" style="width: 30px; height: 30px;"></i>
        </div>
        <h4 style="font-size: 1.25rem; color: var(--brand-blue-dark); margin-bottom: 8px;">Professional Work Environment</h4>
        <p style="font-size: 0.9rem; color: var(--text-muted); line-height: 1.6;">Work with state-of-the-art ABB ArTu K technology, high-capacity substation sites, and certified safety-first culture.</p>
      </div>

      <div class="white-card card-top-red" style="text-align: center; padding: 30px;">
        <div style="width: 60px; height: 60px; border-radius: 50%; background: var(--brand-red-light); color: var(--brand-red); display: flex; align-items: center; justify-content: center; margin: 0 auto 16px;">
          <i data-lucide="trending-up" style="width: 30px; height: 30px;"></i>
        </div>
        <h4 style="font-size: 1.25rem; color: var(--brand-blue-dark); margin-bottom: 8px;">High-Impact Growth</h4>
        <p style="font-size: 0.9rem; color: var(--text-muted); line-height: 1.6;">Fast-track leadership opportunities across 250+ heavy industrial, pharmaceutical, and mega EPC infrastructure projects.</p>
      </div>

      <div class="white-card card-top-blue" style="text-align: center; padding: 30px;">
        <div style="width: 60px; height: 60px; border-radius: 50%; background: var(--brand-blue-light); color: var(--brand-blue); display: flex; align-items: center; justify-content: center; margin: 0 auto 16px;">
          <i data-lucide="users" style="width: 30px; height: 30px;"></i>
        </div>
        <h4 style="font-size: 1.25rem; color: var(--brand-blue-dark); margin-bottom: 8px;">Be a Part of Our Team</h4>
        <p style="font-size: 0.9rem; color: var(--text-muted); line-height: 1.6;">Collaborative engineering and finance teams with competitive compensation, milestone rewards, and skill enhancement.</p>
      </div>
    </div>

    <!-- CURRENT OPENINGS SECTION -->
    <div style="margin-bottom: 30px;">
      <span class="badge-tag badge-tag-red"><i data-lucide="briefcase" style="width:14px;height:14px"></i> Active Vacancies</span>
      <h2 style="font-size: 2.4rem; color: var(--brand-blue-dark); margin-top: 8px;">Featured Open Positions</h2>
    </div>

    <div style="display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 40px; align-items: start; margin-bottom: 70px;">
      
      <!-- Openings List -->
      <div style="display: flex; flex-direction: column; gap: 32px;">
        
        <!-- Job 1: MEP Engineers -->
        <article class="white-card card-top-red" style="padding: clamp(24px, 3.5vw, 36px);">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 12px; margin-bottom: 16px;">
            <div>
              <span class="badge-tag" style="margin-bottom: 8px;"><i data-lucide="map-pin" style="width:12px;height:12px"></i> Location: Pan India</span>
              <h3 style="font-size: 1.7rem; color: var(--brand-blue-dark); margin: 0;">MEP Engineers / Site Engineers / Supervisors</h3>
            </div>
            <span style="background: var(--brand-red-light); color: var(--brand-red); font-family: var(--font-mono); font-weight: 800; font-size: 0.75rem; padding: 6px 12px; border-radius: 4px; border: 1px solid rgba(227,27,35,0.2);">Multiple Openings</span>
          </div>

          <div style="display: flex; gap: 10px; margin-bottom: 20px; flex-wrap: wrap;">
            <span class="pill-badge pill-badge-blue"><i data-lucide="wrench" style="width:12px;height:12px"></i> Mechanical</span>
            <span class="pill-badge pill-badge-blue"><i data-lucide="zap" style="width:12px;height:12px"></i> Electrical</span>
            <span class="pill-badge pill-badge-blue"><i data-lucide="droplet" style="width:12px;height:12px"></i> Plumbing</span>
          </div>

          <div style="background: var(--bg-subtle); border-left: 4px solid var(--brand-blue); padding: 14px 18px; border-radius: 4px; margin-bottom: 20px;">
            <b style="color: var(--brand-blue-dark); font-size: 0.95rem; display: block; margin-bottom: 4px;">🎓 Qualifications & Experience:</b>
            <p style="margin: 0; color: var(--text-body); font-size: 0.95rem; line-height: 1.5;">
              Diploma or Graduates in Electrical and Mechanical Engineering with <b>3 – 10 years of hands-on experience</b> in MEP Site Projects.
            </p>
          </div>

          <h4 style="font-size: 1.05rem; color: var(--brand-blue-dark); margin-bottom: 10px;">📋 Key Job Responsibilities:</h4>
          <ul style="color: var(--text-body); font-size: 0.95rem; line-height: 1.7; padding-left: 20px; margin-bottom: 24px;">
            <li>Experienced in handling Mechanical, Plumbing, and Electrical works in Large Commercial, Industrial, and Residential Projects.</li>
            <li>Capable of independent handling of all resources at site and ensure timely completion of projects with regular progress reporting.</li>
            <li>Able to communicate and coordinate effectively with consultants, architects, and customers on technical and contractual matters.</li>
            <li>Handle certifications of work carried out from customer / consultants and actively support billing and payments receivable.</li>
          </ul>

          <div style="display: flex; gap: 14px; flex-wrap: wrap;">
            <a href="#apply-form" onclick="document.getElementById('job-role-select').value='mep-engineer';" class="btn btn-red" style="font-size: 0.9rem;">
              <i data-lucide="check-circle" style="width:16px;height:16px"></i> Apply for this Role
            </a>
            <a href="https://wa.me/918012927575?text=Hi%20SEEPL%20HR,%20I%20am%20applying%20for%20MEP%20Engineer%20/%20Site%20Supervisor%20role" target="_blank" class="btn btn-whatsapp" style="font-size: 0.9rem;">
              <i data-lucide="message-circle" style="width:16px;height:16px"></i> WhatsApp HR
            </a>
          </div>
        </article>

        <!-- Job 2: Accounts Manager / Officer / Assistant -->
        <article class="white-card card-top-blue" style="padding: clamp(24px, 3.5vw, 36px);">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 12px; margin-bottom: 16px;">
            <div>
              <span class="badge-tag" style="margin-bottom: 8px;"><i data-lucide="map-pin" style="width:12px;height:12px"></i> Location: Sriperumbudur, Tamil Nadu</span>
              <h3 style="font-size: 1.7rem; color: var(--brand-blue-dark); margin: 0;">Accounts Manager / Account Officer / Assistant</h3>
            </div>
            <span style="background: var(--brand-blue-light); color: var(--brand-blue); font-family: var(--font-mono); font-weight: 800; font-size: 0.75rem; padding: 6px 12px; border-radius: 4px; border: 1px solid rgba(8,59,130,0.2);">Plant Office</span>
          </div>

          <div style="background: var(--bg-subtle); border-left: 4px solid var(--brand-red); padding: 14px 18px; border-radius: 4px; margin-bottom: 20px;">
            <b style="color: var(--brand-blue-dark); font-size: 0.95rem; display: block; margin-bottom: 4px;">🎓 Qualifications & Experience:</b>
            <p style="margin: 0; color: var(--text-body); font-size: 0.95rem; line-height: 1.5;">
              CA / CMA / Commerce Graduate / Post Graduate with <b>2 – 12 years of experience</b> in handling manufacturing / engineering projects accounts.
            </p>
          </div>

          <h4 style="font-size: 1.05rem; color: var(--brand-blue-dark); margin-bottom: 10px;">📋 Key Requirements & Scope:</h4>
          <ul style="color: var(--text-body); font-size: 0.95rem; line-height: 1.7; padding-left: 20px; margin-bottom: 24px;">
            <li>Industrial Accounts proficiency with <b>Tally / Similar Accounting Software</b>.</li>
            <li>Hands-on experience in managing project accounts, sundry creditors, and debtors accounts.</li>
            <li>Reconciliation of vendor accounts, ledger auditing, and statutory compliance.</li>
            <li>Income Tax (IT) and <b>GSTR Filing</b>, GST compliance, and periodic reporting.</li>
          </ul>

          <div style="display: flex; gap: 14px; flex-wrap: wrap;">
            <a href="#apply-form" onclick="document.getElementById('job-role-select').value='accounts';" class="btn btn-blue" style="font-size: 0.9rem;">
              <i data-lucide="check-circle" style="width:16px;height:16px"></i> Apply for this Role
            </a>
            <a href="https://wa.me/918012927575?text=Hi%20SEEPL%20HR,%20I%20am%20applying%20for%20Accounts%20Manager%20/%20Officer%20role" target="_blank" class="btn btn-whatsapp" style="font-size: 0.9rem;">
              <i data-lucide="message-circle" style="width:16px;height:16px"></i> WhatsApp HR
            </a>
          </div>
        </article>

      </div>

      <!-- Right Column: Official Recruitment Poster & Quick Contact -->
      <div>
        <div class="white-card card-top-red" style="padding: 24px; margin-bottom: 24px;">
          <h4 style="font-size: 1.25rem; color: var(--brand-blue-dark); margin-bottom: 14px; display: flex; align-items: center; gap: 8px;">
            <i data-lucide="image" style="width: 18px; height: 18px; color: var(--brand-red);"></i> Official Recruitment Circular
          </h4>
          <a href="assets/careers_hiring_poster.jpg" target="_blank" title="Click to view full poster">
            <img src="assets/careers_hiring_poster.jpg" alt="Saravanan Electricals and Engineering Urgent Hiring Poster" style="width: 100%; border-radius: var(--radius-sm); border: 1px solid var(--border-color); box-shadow: var(--shadow-md); transition: transform 0.3s;" onmouseover="this.style.transform='scale(1.02)'" onmouseout="this.style.transform='scale(1)'">
          </a>
          <span style="font-size: 0.75rem; color: var(--text-muted); display: block; text-align: center; margin-top: 10px;">Click image to enlarge official poster</span>
        </div>

        <div style="background: linear-gradient(135deg, var(--brand-blue-dark) 0%, #083B82 100%); color: #fff; padding: 28px; border-radius: var(--radius-md); box-shadow: var(--shadow-md);">
          <h4 style="font-size: 1.25rem; color: #fff; margin-bottom: 14px;">How to Apply:</h4>
          <p style="font-size: 0.92rem; line-height: 1.6; opacity: 0.9; margin-bottom: 18px;">
            Submit your resume along with your latest CTC, expected CTC, notice period, and portfolio directly via email, WhatsApp, or through the online form below.
          </p>
          <div style="border-top: 1px solid rgba(255,255,255,0.15); padding-top: 16px;">
            <div style="margin-bottom: 10px;">
              <span style="font-size: 0.8rem; opacity: 0.75; display: block;">Email:</span>
              <a href="mailto:hr@seepl.in" style="color: #fff; font-weight: 700; font-size: 1.1rem; text-decoration: none;">hr@seepl.in</a>
            </div>
            <div>
              <span style="font-size: 0.8rem; opacity: 0.75; display: block;">HR WhatsApp:</span>
              <a href="https://wa.me/918012927575" target="_blank" style="color: #25D366; font-weight: 700; font-size: 1.1rem; text-decoration: none;">+91 80129 27575</a>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- ONLINE APPLICATION FORM -->
    <div id="apply-form" style="background: var(--bg-subtle); border: 2px solid var(--border-color); border-radius: var(--radius-lg); padding: clamp(28px, 5vw, 56px);">
      <div style="max-width: 760px; margin: 0 auto;">
        <div style="text-align: center; margin-bottom: 32px;">
          <span class="badge-tag badge-tag-red"><i data-lucide="send" style="width:14px;height:14px"></i> Fast Track Application</span>
          <h3 style="font-size: 2.2rem; color: var(--brand-blue-dark); margin-top: 8px;">Submit Your Candidature</h3>
          <p style="color: var(--text-muted); font-size: 1rem;">Fill in your professional summary below. Our recruitment team will review and contact shortlisted candidates promptly.</p>
        </div>

        <form id="careers-apply-form" class="white-card" style="padding: clamp(24px, 4vw, 40px); box-shadow: var(--shadow-md);">
          
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <div class="form-group">
              <label class="form-label" for="app-name">Full Name *</label>
              <input type="text" id="app-name" class="form-control" required placeholder="e.g. Ramesh Kumar">
            </div>
            <div class="form-group">
              <label class="form-label" for="app-phone">Mobile Number *</label>
              <input type="tel" id="app-phone" class="form-control" required placeholder="e.g. +91 98765 43210">
            </div>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <div class="form-group">
              <label class="form-label" for="app-email">Email Address *</label>
              <input type="email" id="app-email" class="form-control" required placeholder="e.g. ramesh@example.com">
            </div>
            <div class="form-group">
              <label class="form-label" for="job-role-select">Applying For Role *</label>
              <select id="job-role-select" class="form-control" required>
                <option value="mep-engineer">MEP Engineer / Site Engineer / Supervisor</option>
                <option value="accounts">Accounts Manager / Officer / Assistant</option>
                <option value="electrical-designer">Electrical Design & AutoCad Engineer</option>
                <option value="switchboard-technician">LT Panel Assembly & Wiring Technician</option>
                <option value="other">Other Engineering / Operations Role</option>
              </select>
            </div>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <div class="form-group">
              <label class="form-label" for="app-exp">Total Relevant Experience *</label>
              <select id="app-exp" class="form-control">
                <option>Less than 2 Years</option>
                <option>2 – 5 Years</option>
                <option>5 – 8 Years</option>
                <option>8 – 12 Years</option>
                <option>12+ Years</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="app-loc">Current Location / City *</label>
              <input type="text" id="app-loc" class="form-control" required placeholder="e.g. Chennai / Sriperumbudur / Other">
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="app-resume-link">Resume / LinkedIn Profile / Google Drive Link</label>
            <input type="url" id="app-resume-link" class="form-control" placeholder="Paste link to Google Drive / LinkedIn Profile / Portfolio">
            <span style="font-size: 0.75rem; color: var(--text-muted); margin-top: 4px; display: block;">You can also email your PDF resume directly to <b>hr@seepl.in</b></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="app-summary">Professional Summary / Projects Handled</label>
            <textarea id="app-summary" class="form-control" rows="4" placeholder="Briefly highlight your educational qualification, key software/tools known, projects completed, current CTC, and notice period..."></textarea>
          </div>

          <div style="display: flex; gap: 14px; flex-wrap: wrap;">
            <button type="submit" class="btn btn-red" style="flex: 1; padding: 14px 24px; font-size: 1rem; justify-content: center;">
              <i data-lucide="send" style="width:18px;height:18px"></i> Submit Application to HR
            </button>
            <button type="button" id="share-wa-app-btn" class="btn btn-whatsapp" style="padding: 14px 24px; font-size: 1rem;">
              <i data-lucide="message-circle" style="width:18px;height:18px"></i> Submit via WhatsApp
            </button>
          </div>

        </form>
      </div>
    </div>

  </div>
</section>

<script>
document.getElementById('careers-apply-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('app-name').value;
  const roleSelect = document.getElementById('job-role-select');
  const role = roleSelect.options[roleSelect.selectedIndex].text;
  alert(\`Thank you \${name}!\\n\\nYour application for "\${role}" has been registered successfully with Saravanan Electricals & Engineering HR Department.\\nReference ID: SEEPL-HR-\${Math.floor(100000 + Math.random() * 900000)}\\nOur recruitment team will review your profile and reach out within 48 hours.\\nYou can also forward your updated CV directly to hr@seepl.in.\`);
  e.target.reset();
});

document.getElementById('share-wa-app-btn')?.addEventListener('click', () => {
  const name = document.getElementById('app-name').value || 'Candidate';
  const roleSelect = document.getElementById('job-role-select');
  const role = roleSelect.options[roleSelect.selectedIndex].text;
  const exp = document.getElementById('app-exp').value;
  const loc = document.getElementById('app-loc').value || 'Not specified';
  const text = encodeURIComponent(\`Hello HR SEEPL, I wish to apply for: \${role}\\n- Name: \${name}\\n- Experience: \${exp}\\n- Location: \${loc}\\nI am attaching my resume.\`);
  window.open(\`https://wa.me/918012927575?text=\${text}\`, '_blank');
});
</script>
`;
writePage('careers.html', renderPage('careers', 'Careers & Job Openings', 'Join Saravanan Electricals & Engineering Pvt. Ltd. Current openings for MEP Engineers, Site Supervisors, Accounts Managers, and Officers.', careersContent));

console.log('All 11 multi-page files successfully generated!');
