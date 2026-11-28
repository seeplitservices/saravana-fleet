const fs = require('fs');
const path = require('path');

// Ensure directories exist
['css', 'js', 'seepl_website/css', 'seepl_website/js'].forEach(d => {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

// ============================================================================
// 1. MASTER CSS STYLESHEET (Bright, Professional & Elegant Engineering Theme)
// ============================================================================
const sharedCSS = `/* ==========================================================================
   SARAVANAN ELECTRICALS & ENGINEERING PVT. LTD. (SEEPL)
   Design System: Bright, Professional & Elegant Engineering Theme
   Brand Colors: Saravanan Red (#E31B23) & Royal Navy (#083B82)
   ========================================================================== */

:root {
  /* Brand Primary Colors from Official Logo */
  --brand-red: #E31B23;
  --brand-red-dark: #B91219;
  --brand-red-light: #FEE2E2;
  --brand-red-glow: rgba(227, 27, 35, 0.25);

  --brand-blue: #083B82;
  --brand-blue-dark: #052654;
  --brand-blue-light: #EBF3FC;
  --brand-blue-muted: #1E4D8C;

  --brand-teal: #008AA8;
  --brand-teal-dark: #006D85;
  --brand-teal-light: #E0F7FA;

  --accent-gold: #D97706;
  --accent-gold-light: #FEF3C7;

  /* Crisp Light Theme Surfaces (Bright & Attractive) */
  --bg-page: #F8FAFC;
  --bg-surface: #FFFFFF;
  --bg-subtle: #F1F5F9;
  --bg-alt: #EDF2F7;
  --border-color: #E2E8F0;
  --border-strong: #CBD5E1;

  /* Typography Colors */
  --text-dark: #0A192F;
  --text-body: #334155;
  --text-muted: #64748B;
  --text-light: #94A3B8;

  /* Elegant Corporate Typography */
  --font-logo: 'Cinzel', 'Playfair Display', 'Times New Roman', serif;
  --font-heading: 'Outfit', 'Plus Jakarta Sans', system-ui, sans-serif;
  --font-body: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', 'SF Mono', monospace;

  /* Elevation Shadows */
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.08), 0 2px 4px -1px rgba(0, 0, 0, 0.04);
  --shadow-lg: 0 10px 15px -3px rgba(8, 59, 130, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.04);
  --shadow-xl: 0 20px 25px -5px rgba(8, 59, 130, 0.12), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  --shadow-red: 0 8px 20px rgba(227, 27, 35, 0.25);

  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

/* Base Resets */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  font-size: 16px;
}

body {
  font-family: var(--font-body);
  color: var(--text-body);
  background-color: var(--bg-page);
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  overflow-x: hidden;
}

/* Accessibility Focus Ring */
a:focus-visible,
button:focus-visible,
input:focus-visible,
select:focus-visible,
textarea:focus-visible {
  outline: 3px solid var(--brand-red);
  outline-offset: 3px;
}

/* Screen reader skip link */
.skip-link {
  position: absolute;
  top: -60px;
  left: 20px;
  background: var(--brand-red);
  color: #fff;
  padding: 10px 18px;
  font-weight: 700;
  z-index: 99999;
  transition: top 0.2s;
  text-decoration: none;
  border-radius: var(--radius-sm);
}
.skip-link:focus {
  top: 15px;
}

/* Container */
.container {
  width: 100%;
  max-width: 1360px;
  margin: 0 auto;
  padding: 0 clamp(16px, 4vw, 40px);
}

/* Headings */
h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-heading);
  color: var(--text-dark);
  line-height: 1.15;
  font-weight: 700;
  letter-spacing: -0.015em;
}

.text-red {
  color: var(--brand-red) !important;
}
.text-blue {
  color: var(--brand-blue) !important;
}

/* Badges */
.badge-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--brand-blue);
  background: var(--brand-blue-light);
  padding: 5px 14px;
  border-radius: 50px;
  border: 1px solid rgba(8, 59, 130, 0.2);
  margin-bottom: 14px;
}
.badge-tag-red {
  color: var(--brand-red);
  background: var(--brand-red-light);
  border-color: rgba(227, 27, 35, 0.2);
}

.section-title {
  font-size: clamp(2rem, 3.8vw, 3rem);
  font-weight: 800;
  color: var(--text-dark);
  margin-bottom: 14px;
}

.section-lead {
  font-size: clamp(1.05rem, 1.4vw, 1.25rem);
  color: var(--text-muted);
  max-width: 760px;
  line-height: 1.6;
}

.section-padding {
  padding: clamp(60px, 7vw, 100px) 0;
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 48px;
  padding: 12px 26px;
  font-family: var(--font-body);
  font-weight: 700;
  font-size: 0.9375rem;
  text-decoration: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: var(--transition);
  border: 1px solid transparent;
  white-space: nowrap;
}

.btn-red {
  background: var(--brand-red);
  color: #ffffff;
  box-shadow: 0 4px 14px rgba(227, 27, 35, 0.3);
}
.btn-red:hover {
  background: var(--brand-red-dark);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(227, 27, 35, 0.45);
  color: #ffffff;
}

.btn-blue {
  background: var(--brand-blue);
  color: #ffffff;
  box-shadow: 0 4px 14px rgba(8, 59, 130, 0.25);
}
.btn-blue:hover {
  background: var(--brand-blue-dark);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(8, 59, 130, 0.35);
  color: #ffffff;
}

.btn-outline-blue {
  background: transparent;
  color: var(--brand-blue);
  border: 2px solid var(--brand-blue);
}
.btn-outline-blue:hover {
  background: var(--brand-blue);
  color: #ffffff;
  transform: translateY(-2px);
}

.btn-outline-red {
  background: transparent;
  color: var(--brand-red);
  border: 2px solid var(--brand-red);
}
.btn-outline-red:hover {
  background: var(--brand-red);
  color: #ffffff;
  transform: translateY(-2px);
}

.btn-whatsapp {
  background: #25D366;
  color: #ffffff;
}
.btn-whatsapp:hover {
  background: #1ebc59;
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(37, 211, 102, 0.35);
  color: #ffffff;
}

/* ==========================================================================
   TOP UTILITY BAR
   ========================================================================== */
.topbar {
  background: #ffffff;
  border-bottom: 1px solid var(--border-color);
  font-size: 0.8125rem;
  padding: 8px 0;
  color: var(--text-muted);
}
.topbar-wrapper {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}
.topbar-contact-items {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}
.topbar-contact-items a, .topbar-contact-items span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--text-body);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}
.topbar-contact-items a:hover {
  color: var(--brand-red);
}
.topbar-badges {
  display: flex;
  align-items: center;
  gap: 10px;
}
.pill-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 10px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
}
.pill-badge-gold {
  background: var(--accent-gold-light);
  color: var(--accent-gold);
  border: 1px solid rgba(217, 119, 6, 0.3);
}
.pill-badge-blue {
  background: var(--brand-blue-light);
  color: var(--brand-blue);
  border: 1px solid rgba(8, 59, 130, 0.2);
}

/* ==========================================================================
   MAIN NAVIGATION HEADER & LOGO
   Kovaion-Inspired Enterprise Structure with Elegant Mega Dropdowns
   ========================================================================== */
.site-header {
  position: sticky;
  top: 0;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(8, 59, 130, 0.1);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
}
.header-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 80px;
  gap: 20px;
}

/* THE BRAND LOGO - With Lunchr-Inspired Kinetic Font Wave */
.brand-identity-link {
  display: flex;
  align-items: center;
  gap: 14px;
  text-decoration: none;
  flex-shrink: 0;
  cursor: pointer;
}
.brand-emblem-svg {
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.brand-identity-link:hover .brand-emblem-svg {
  transform: rotate(15deg) scale(1.12);
}
.brand-typography {
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.brand-name {
  font-family: var(--font-logo);
  font-size: 1.65rem;
  font-weight: 900;
  color: var(--brand-red);
  letter-spacing: 0.05em;
  line-height: 0.95;
  text-transform: uppercase;
  display: inline-flex;
}
.brand-name span {
  display: inline-block;
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), color 0.2s ease;
}
.brand-identity-link:hover .brand-name span:nth-child(1) { transform: translateY(-4px) scale(1.08); transition-delay: 0.02s; }
.brand-identity-link:hover .brand-name span:nth-child(2) { transform: translateY(-6px) scale(1.12); transition-delay: 0.05s; }
.brand-identity-link:hover .brand-name span:nth-child(3) { transform: translateY(-5px) scale(1.10); transition-delay: 0.08s; }
.brand-identity-link:hover .brand-name span:nth-child(4) { transform: translateY(-7px) scale(1.14); transition-delay: 0.11s; }
.brand-identity-link:hover .brand-name span:nth-child(5) { transform: translateY(-5px) scale(1.10); transition-delay: 0.14s; }
.brand-identity-link:hover .brand-name span:nth-child(6) { transform: translateY(-6px) scale(1.12); transition-delay: 0.17s; }
.brand-identity-link:hover .brand-name span:nth-child(7) { transform: translateY(-4px) scale(1.08); transition-delay: 0.20s; }
.brand-identity-link:hover .brand-name span:nth-child(8) { transform: translateY(-6px) scale(1.12); transition-delay: 0.23s; }
.brand-identity-link:hover .brand-name span:nth-child(9) { transform: translateY(-4px) scale(1.08); transition-delay: 0.26s; }

.brand-tagline {
  font-family: var(--font-logo);
  font-size: 0.62rem;
  font-weight: 800;
  color: var(--brand-blue);
  letter-spacing: 0.08em;
  line-height: 1.25;
  margin-top: 4px;
  text-transform: uppercase;
  transition: letter-spacing 0.3s ease, color 0.3s ease;
}
.brand-identity-link:hover .brand-tagline {
  letter-spacing: 0.12em;
  color: var(--brand-blue-dark);
}

/* ==========================================================================
   LUNCHR-INSPIRED KINETIC BOUNCE & POP TYPOGRAPHY SYSTEM
   (Fluid, bubbly squash & stretch character animations)
   ========================================================================== */
@keyframes lunchrBounceIn {
  0% {
    opacity: 0;
    transform: translateY(30px) scale(0.6) rotate(-4deg);
  }
  50% {
    opacity: 1;
    transform: translateY(-8px) scale(1.12) rotate(2deg);
  }
  75% {
    transform: translateY(3px) scale(0.96) rotate(-1deg);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1) rotate(0deg);
  }
}

@keyframes lunchrJellyPulse {
  0%, 100% {
    transform: scale(1, 1);
  }
  30% {
    transform: scale(1.15, 0.85);
  }
  40% {
    transform: scale(0.88, 1.12);
  }
  50% {
    transform: scale(1.06, 0.94);
  }
  65% {
    transform: scale(0.98, 1.02);
  }
  75% {
    transform: scale(1.02, 0.98);
  }
}

@keyframes lunchrWaveChar {
  0%, 100% {
    transform: translateY(0) scale(1);
  }
  50% {
    transform: translateY(-10px) scale(1.15);
  }
}

.kinetic-char-word {
  display: inline-block;
  white-space: nowrap;
}
.kinetic-char {
  display: inline-block;
  animation: lunchrBounceIn 0.75s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}

/* Hover-triggered interactive jelly wave on words */
.kinetic-jelly-hover {
  display: inline-block;
  cursor: pointer;
  transition: transform 0.2s ease;
}
.kinetic-jelly-hover:hover {
  animation: lunchrJellyPulse 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  color: var(--brand-red) !important;
}

/* Kovaion-Style Streamlined Navigation */
.main-nav {
  display: flex;
  align-items: center;
}
.nav-list {
  display: flex;
  align-items: center;
  gap: 4px;
  list-style: none;
  margin: 0;
  padding: 0;
}
.nav-item {
  position: relative;
}
.nav-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 10px 14px;
  color: #1E293B;
  font-weight: 600;
  font-size: 0.9375rem;
  text-decoration: none;
  border-radius: 8px;
  transition: all 0.2s ease;
  white-space: nowrap;
}
.nav-link:hover,
.nav-item:hover > .nav-link {
  color: var(--brand-blue);
  background: rgba(8, 59, 130, 0.04);
}
.nav-link.active {
  color: var(--brand-red);
  font-weight: 700;
  background: rgba(227, 27, 35, 0.04);
}
.nav-link .nav-arrow {
  width: 14px;
  height: 14px;
  transition: transform 0.25s ease;
  color: #64748B;
}
.nav-item:hover .nav-arrow {
  transform: rotate(180deg);
  color: var(--brand-blue);
}

/* Elegant Dropdown Menu */
.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 280px;
  background: #FFFFFF;
  border: 1px solid rgba(8, 59, 130, 0.1);
  border-radius: 12px;
  box-shadow: 0 16px 40px -8px rgba(8, 59, 130, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.02);
  padding: 10px;
  opacity: 0;
  visibility: hidden;
  transform: translateY(12px);
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  z-index: 1050;
  list-style: none;
}
.nav-item:hover .dropdown-menu {
  opacity: 1;
  visibility: visible;
  transform: translateY(4px);
}
.dropdown-link {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 10px 14px;
  text-decoration: none;
  border-radius: 8px;
  transition: all 0.2s ease;
}
.dropdown-link:hover {
  background: rgba(8, 59, 130, 0.05);
  transform: translateX(4px);
}
.dropdown-icon {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: rgba(8, 59, 130, 0.08);
  color: var(--brand-blue);
  transition: background 0.2s, color 0.2s;
}
.dropdown-link:hover .dropdown-icon {
  background: var(--brand-red);
  color: #FFFFFF;
}
.dropdown-title {
  display: block;
  font-size: 0.9rem;
  font-weight: 700;
  color: #0F172A;
  line-height: 1.3;
}
.dropdown-desc {
  display: block;
  font-size: 0.775rem;
  color: #64748B;
  line-height: 1.4;
  margin-top: 2px;
}

/* Badge for 3D and Hiring */
.nav-badge-pill {
  font-size: 0.65rem;
  font-family: var(--font-mono);
  font-weight: 800;
  padding: 2px 7px;
  border-radius: 12px;
  letter-spacing: 0.04em;
  display: inline-flex;
  align-items: center;
}
.badge-3d {
  background: linear-gradient(135deg, #E31B23, #F97316);
  color: #ffffff;
}
.badge-hiring {
  background: #10B981;
  color: #ffffff;
}

.mobile-toggle-btn {
  display: none;
  background: transparent;
  border: 1.5px solid var(--brand-blue);
  color: var(--brand-blue);
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  font-weight: 700;
  align-items: center;
  gap: 6px;
}

/* ==========================================================================
   PAGE BANNER (FOR MULTI-PAGE SUBPAGES)
   ========================================================================== */
.page-banner {
  background: linear-gradient(135deg, #FFFFFF 0%, var(--brand-blue-light) 100%);
  border-bottom: 1px solid var(--border-color);
  padding: clamp(40px, 6vw, 64px) 0;
  position: relative;
  overflow: hidden;
}
.page-banner::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 6px;
  height: 100%;
  background: var(--brand-red);
}
.breadcrumbs {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.875rem;
  color: var(--text-muted);
  margin-bottom: 12px;
}
.breadcrumbs a {
  color: var(--brand-blue);
  text-decoration: none;
  font-weight: 600;
}
.breadcrumbs a:hover {
  color: var(--brand-red);
}
.banner-heading {
  font-size: clamp(2.2rem, 4vw, 3.5rem);
  font-weight: 800;
  color: var(--brand-blue-dark);
  margin-bottom: 10px;
}
.banner-lead {
  font-size: 1.15rem;
  color: var(--text-body);
  max-width: 720px;
}

/* ==========================================================================
   3D CYBERSECURITY ECOSYSTEM / ZAJO & SKRIPIN STYLE (Dribbble 26973886)
   Houdini Procedural Visuals: Tron-like grids, glowing data beams & shield rings
   ========================================================================== */
.cyber-ecosystem-wrapper {
  background: radial-gradient(circle at 50% 20%, #0D2847 0%, #061527 60%, #030B14 100%);
  border: 1px solid rgba(0, 212, 255, 0.2);
  border-radius: 24px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 25px 60px rgba(3, 11, 20, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

/* Animated 3D Holographic Grid */
.cyber-3d-grid {
  position: absolute;
  bottom: -60px;
  left: -20%;
  right: -20%;
  height: 280px;
  background-image: 
    linear-gradient(rgba(0, 212, 255, 0.18) 1.5px, transparent 1.5px),
    linear-gradient(90deg, rgba(0, 212, 255, 0.18) 1.5px, transparent 1.5px);
  background-size: 40px 40px;
  transform: perspective(400px) rotateX(65deg);
  transform-origin: bottom center;
  mask-image: linear-gradient(to top, rgba(0,0,0,1) 15%, transparent 95%);
  -webkit-mask-image: linear-gradient(to top, rgba(0,0,0,1) 15%, transparent 95%);
  animation: cyberGridMove 8s linear infinite;
  pointer-events: none;
}
@keyframes cyberGridMove {
  0% { background-position: 0 0; }
  100% { background-position: 0 40px; }
}

/* Glowing Holographic Shield Ring */
.cyber-shield-ring {
  position: absolute;
  width: 480px;
  height: 480px;
  border-radius: 50%;
  border: 1.5px dashed rgba(0, 212, 255, 0.35);
  box-shadow: 0 0 40px rgba(0, 212, 255, 0.15), inset 0 0 30px rgba(0, 212, 255, 0.1);
  animation: cyberRingRotate 24s linear infinite;
  pointer-events: none;
}
@keyframes cyberRingRotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Translucent Kevlar / Chrome Ecosystem Blocks */
.cyber-block-shield {
  background: rgba(13, 40, 71, 0.65);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(0, 212, 255, 0.22);
  border-radius: 16px;
  padding: 24px;
  position: relative;
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
}
.cyber-block-shield:hover {
  transform: translateY(-6px) scale(1.02);
  border-color: #00D4FF;
  box-shadow: 0 16px 40px rgba(0, 212, 255, 0.2);
}

/* Data Beam / Laser Scan Pulse */
.cyber-data-beam {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, #00D4FF, #E31B23, transparent);
  box-shadow: 0 0 16px #00D4FF;
  animation: cyberScanline 4s ease-in-out infinite;
}
@keyframes cyberScanline {
  0% { transform: translateY(0); opacity: 0; }
  30% { opacity: 1; }
  70% { opacity: 1; }
  100% { transform: translateY(320px); opacity: 0; }
}

/* Cyber Telemetry Status */
.cyber-status-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 700;
  color: #00D4FF;
  background: rgba(0, 212, 255, 0.1);
  border: 1px solid rgba(0, 212, 255, 0.3);
  padding: 4px 12px;
  border-radius: 20px;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

/* ==========================================================================
   3D CYBERSECURITY ECOSYSTEM / ZAJO & SKRIPIN STYLE (Dribbble 26973886)
   Houdini Procedural Visuals: Tron-like grids, glowing data beams & shield rings
   ========================================================================== */
.cyber-ecosystem-wrapper {
  background: radial-gradient(circle at 50% 20%, #0D2847 0%, #061527 60%, #030B14 100%);
  border: 1px solid rgba(0, 212, 255, 0.2);
  border-radius: 24px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 25px 60px rgba(3, 11, 20, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

/* Animated 3D Holographic Grid */
.cyber-3d-grid {
  position: absolute;
  bottom: -60px;
  left: -20%;
  right: -20%;
  height: 280px;
  background-image: 
    linear-gradient(rgba(0, 212, 255, 0.18) 1.5px, transparent 1.5px),
    linear-gradient(90deg, rgba(0, 212, 255, 0.18) 1.5px, transparent 1.5px);
  background-size: 40px 40px;
  transform: perspective(400px) rotateX(65deg);
  transform-origin: bottom center;
  mask-image: linear-gradient(to top, rgba(0,0,0,1) 15%, transparent 95%);
  -webkit-mask-image: linear-gradient(to top, rgba(0,0,0,1) 15%, transparent 95%);
  animation: cyberGridMove 8s linear infinite;
  pointer-events: none;
}
@keyframes cyberGridMove {
  0% { background-position: 0 0; }
  100% { background-position: 0 40px; }
}

/* Glowing Holographic Shield Ring */
.cyber-shield-ring {
  position: absolute;
  width: 480px;
  height: 480px;
  border-radius: 50%;
  border: 1.5px dashed rgba(0, 212, 255, 0.35);
  box-shadow: 0 0 40px rgba(0, 212, 255, 0.15), inset 0 0 30px rgba(0, 212, 255, 0.1);
  animation: cyberRingRotate 24s linear infinite;
  pointer-events: none;
}
@keyframes cyberRingRotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Translucent Kevlar / Chrome Ecosystem Blocks */
.cyber-block-shield {
  background: rgba(13, 40, 71, 0.65);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(0, 212, 255, 0.22);
  border-radius: 16px;
  padding: 24px;
  position: relative;
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
}
.cyber-block-shield:hover {
  transform: translateY(-6px) scale(1.02);
  border-color: #00D4FF;
  box-shadow: 0 16px 40px rgba(0, 212, 255, 0.2);
}

/* Data Beam / Laser Scan Pulse */
.cyber-data-beam {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, #00D4FF, #E31B23, transparent);
  box-shadow: 0 0 16px #00D4FF;
  animation: cyberScanline 4s ease-in-out infinite;
}
@keyframes cyberScanline {
  0% { transform: translateY(0); opacity: 0; }
  30% { opacity: 1; }
  70% { opacity: 1; }
  100% { transform: translateY(320px); opacity: 0; }
}

/* Cyber Telemetry Status */
.cyber-status-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 700;
  color: #00D4FF;
  background: rgba(0, 212, 255, 0.1);
  border: 1px solid rgba(0, 212, 255, 0.3);
  padding: 4px 12px;
  border-radius: 20px;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

/* ==========================================================================
   AI FINANCIAL INTELLIGENCE / ZAJNO AXON LABS STYLE (Dribbble 27848306)
   Living Graphs, Connected Nodes, Ambient Gradients, and Telemetry Pills
   ========================================================================== */
.fin-graph-container {
  background: linear-gradient(135deg, #07162C 0%, #0F2A4A 100%);
  border: 1px solid rgba(0, 138, 168, 0.25);
  border-radius: 20px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(7, 22, 44, 0.4);
}
.fin-graph-grid {
  position: absolute;
  inset: 0;
  background-image: 
    linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
  background-size: 30px 30px;
  pointer-events: none;
}
.fin-node-pulse {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10B981;
  box-shadow: 0 0 12px #10B981;
  animation: finGlow 2s ease-in-out infinite;
}
@keyframes finGlow {
  0%, 100% { opacity: 0.5; transform: scale(0.9); }
  50% { opacity: 1; transform: scale(1.3); }
}

.fin-metric-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 30px;
  padding: 6px 14px;
  color: #E2E8F0;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  backdrop-filter: blur(8px);
}
.fin-metric-badge-up {
  color: #34D399;
}
.fin-sparkline {
  stroke-dasharray: 200;
  stroke-dashoffset: 200;
  animation: drawSparkline 2.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
@keyframes drawSparkline {
  to { stroke-dashoffset: 0; }
}

/* AI Financial Intelligence Bento Cards */
.fin-intel-card {
  background: #FFFFFF;
  border: 1px solid rgba(8, 59, 130, 0.1);
  border-radius: 18px;
  padding: 24px;
  position: relative;
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 4px 20px rgba(8, 59, 130, 0.04);
}
.fin-intel-card:hover {
  transform: translateY(-5px);
  border-color: rgba(8, 59, 130, 0.25);
  box-shadow: 0 16px 36px rgba(8, 59, 130, 0.1);
}

/* ==========================================================================
   AI FINANCIAL INTELLIGENCE / ZAJNO AXON LABS STYLE (Dribbble 27848306)
   Living Graphs, Connected Nodes, Ambient Gradients, and Telemetry Pills
   ========================================================================== */
.fin-graph-container {
  background: linear-gradient(135deg, #07162C 0%, #0F2A4A 100%);
  border: 1px solid rgba(0, 138, 168, 0.25);
  border-radius: 20px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(7, 22, 44, 0.4);
}
.fin-graph-grid {
  position: absolute;
  inset: 0;
  background-image: 
    linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
  background-size: 30px 30px;
  pointer-events: none;
}
.fin-node-pulse {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10B981;
  box-shadow: 0 0 12px #10B981;
  animation: finGlow 2s ease-in-out infinite;
}
@keyframes finGlow {
  0%, 100% { opacity: 0.5; transform: scale(0.9); }
  50% { opacity: 1; transform: scale(1.3); }
}

.fin-metric-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 30px;
  padding: 6px 14px;
  color: #E2E8F0;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  backdrop-filter: blur(8px);
}
.fin-metric-badge-up {
  color: #34D399;
}
.fin-sparkline {
  stroke-dasharray: 200;
  stroke-dashoffset: 200;
  animation: drawSparkline 2.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
@keyframes drawSparkline {
  to { stroke-dashoffset: 0; }
}

/* AI Financial Intelligence Bento Cards */
.fin-intel-card {
  background: #FFFFFF;
  border: 1px solid rgba(8, 59, 130, 0.1);
  border-radius: 18px;
  padding: 24px;
  position: relative;
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 4px 20px rgba(8, 59, 130, 0.04);
}
.fin-intel-card:hover {
  transform: translateY(-5px);
  border-color: rgba(8, 59, 130, 0.25);
  box-shadow: 0 16px 36px rgba(8, 59, 130, 0.1);
}

/* ==========================================================================
   AI MEETING TOOL / TUBIK-STYLE MODERN SAAS UI COMPONENTS
   Inspired by https://dribbble.com/shots/24384235-AI-Meeting-Tool-Landing-Page
   ========================================================================== */
.saas-announcement-chip {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: #FFFFFF;
  border: 1px solid rgba(8, 59, 130, 0.12);
  border-radius: 50px;
  padding: 6px 16px 6px 8px;
  box-shadow: 0 4px 16px rgba(8, 59, 130, 0.05);
  font-size: 0.8125rem;
  font-weight: 600;
  color: #1E293B;
  margin-bottom: 24px;
  transition: all 0.25s ease;
  cursor: pointer;
}
.saas-announcement-chip:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(8, 59, 130, 0.1);
  border-color: var(--brand-red);
}
.saas-chip-pill {
  background: linear-gradient(135deg, var(--brand-red), #F97316);
  color: #FFFFFF;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 800;
  padding: 3px 10px;
  border-radius: 20px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

/* Floating SaaS Live Badge / Meeting Status Widget */
.floating-saas-widget {
  position: absolute;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(8, 59, 130, 0.12);
  border-radius: 16px;
  padding: 12px 18px;
  box-shadow: 0 16px 36px -6px rgba(8, 59, 130, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.8);
  display: flex;
  align-items: center;
  gap: 12px;
  z-index: 10;
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.floating-saas-widget:hover {
  transform: translateY(-4px) scale(1.03);
}

/* Audio Waveform / Real-time activity pulse indicator */
.audio-pulse-indicator {
  display: flex;
  align-items: center;
  gap: 3px;
  height: 18px;
}
.audio-pulse-bar {
  width: 3px;
  background: var(--brand-red);
  border-radius: 3px;
  animation: audioBarWave 1.2s ease-in-out infinite alternate;
}
.audio-pulse-bar:nth-child(1) { height: 8px; animation-delay: 0.1s; }
.audio-pulse-bar:nth-child(2) { height: 16px; animation-delay: 0.25s; }
.audio-pulse-bar:nth-child(3) { height: 12px; animation-delay: 0.4s; }
.audio-pulse-bar:nth-child(4) { height: 18px; animation-delay: 0.15s; }

@keyframes audioBarWave {
  0% { transform: scaleY(0.4); }
  100% { transform: scaleY(1.3); }
}

/* Glassmorphism Feature Card */
.saas-feature-card {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(8, 59, 130, 0.08);
  border-radius: 20px;
  padding: 28px;
  box-shadow: 0 10px 30px -5px rgba(8, 59, 130, 0.06);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
  overflow: hidden;
}
.saas-feature-card:hover {
  transform: translateY(-6px);
  border-color: rgba(8, 59, 130, 0.2);
  box-shadow: 0 20px 40px -10px rgba(8, 59, 130, 0.14);
}
.saas-feature-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--brand-red), var(--brand-blue));
  opacity: 0;
  transition: opacity 0.3s ease;
}
.saas-feature-card:hover::before {
  opacity: 1;
}

/* Trust Bar with SaaS Logo Cloud */
.saas-trust-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 36px;
  flex-wrap: wrap;
  padding: 24px 0;
  border-top: 1px solid rgba(8, 59, 130, 0.08);
  border-bottom: 1px solid rgba(8, 59, 130, 0.08);
  margin: 36px 0;
}
.saas-trust-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.875rem;
  font-weight: 700;
  color: #64748B;
  transition: color 0.2s ease;
}
.saas-trust-item:hover {
  color: var(--brand-blue-dark);
}

/* ==========================================================================
   AI MEETING TOOL / TUBIK-STYLE MODERN SAAS UI COMPONENTS
   Inspired by https://dribbble.com/shots/24384235-AI-Meeting-Tool-Landing-Page
   ========================================================================== */
.saas-announcement-chip {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: #FFFFFF;
  border: 1px solid rgba(8, 59, 130, 0.12);
  border-radius: 50px;
  padding: 6px 16px 6px 8px;
  box-shadow: 0 4px 16px rgba(8, 59, 130, 0.05);
  font-size: 0.8125rem;
  font-weight: 600;
  color: #1E293B;
  margin-bottom: 24px;
  transition: all 0.25s ease;
  cursor: pointer;
}
.saas-announcement-chip:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(8, 59, 130, 0.1);
  border-color: var(--brand-red);
}
.saas-chip-pill {
  background: linear-gradient(135deg, var(--brand-red), #F97316);
  color: #FFFFFF;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 800;
  padding: 3px 10px;
  border-radius: 20px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

/* Floating SaaS Live Badge / Meeting Status Widget */
.floating-saas-widget {
  position: absolute;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(8, 59, 130, 0.12);
  border-radius: 16px;
  padding: 12px 18px;
  box-shadow: 0 16px 36px -6px rgba(8, 59, 130, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.8);
  display: flex;
  align-items: center;
  gap: 12px;
  z-index: 10;
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.floating-saas-widget:hover {
  transform: translateY(-4px) scale(1.03);
}

/* Audio Waveform / Real-time activity pulse indicator */
.audio-pulse-indicator {
  display: flex;
  align-items: center;
  gap: 3px;
  height: 18px;
}
.audio-pulse-bar {
  width: 3px;
  background: var(--brand-red);
  border-radius: 3px;
  animation: audioBarWave 1.2s ease-in-out infinite alternate;
}
.audio-pulse-bar:nth-child(1) { height: 8px; animation-delay: 0.1s; }
.audio-pulse-bar:nth-child(2) { height: 16px; animation-delay: 0.25s; }
.audio-pulse-bar:nth-child(3) { height: 12px; animation-delay: 0.4s; }
.audio-pulse-bar:nth-child(4) { height: 18px; animation-delay: 0.15s; }

@keyframes audioBarWave {
  0% { transform: scaleY(0.4); }
  100% { transform: scaleY(1.3); }
}

/* Glassmorphism Feature Card */
.saas-feature-card {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(8, 59, 130, 0.08);
  border-radius: 20px;
  padding: 28px;
  box-shadow: 0 10px 30px -5px rgba(8, 59, 130, 0.06);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
  overflow: hidden;
}
.saas-feature-card:hover {
  transform: translateY(-6px);
  border-color: rgba(8, 59, 130, 0.2);
  box-shadow: 0 20px 40px -10px rgba(8, 59, 130, 0.14);
}
.saas-feature-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--brand-red), var(--brand-blue));
  opacity: 0;
  transition: opacity 0.3s ease;
}
.saas-feature-card:hover::before {
  opacity: 1;
}

/* Trust Bar with SaaS Logo Cloud */
.saas-trust-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 36px;
  flex-wrap: wrap;
  padding: 24px 0;
  border-top: 1px solid rgba(8, 59, 130, 0.08);
  border-bottom: 1px solid rgba(8, 59, 130, 0.08);
  margin: 36px 0;
}
.saas-trust-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.875rem;
  font-weight: 700;
  color: #64748B;
  transition: color 0.2s ease;
}
.saas-trust-item:hover {
  color: var(--brand-blue-dark);
}

/* ==========================================================================
   JITTER-STYLE MODERN BENTO BLOCKS & MOTION UI SYSTEM
   Inspired by https://jitter.video/template/landing-page-blocks/
   ========================================================================== */
.jitter-hero-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 32px;
  align-items: center;
}

/* Bento Grid System */
.bento-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 24px;
}
.bento-col-4 { grid-column: span 4; }
.bento-col-6 { grid-column: span 6; }
.bento-col-8 { grid-column: span 8; }
.bento-col-12 { grid-column: span 12; }

/* Jitter-Style Modular Block */
.jitter-block {
  background: #FFFFFF;
  border: 1px solid rgba(8, 59, 130, 0.08);
  border-radius: 20px;
  padding: 32px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 4px 20px -2px rgba(8, 59, 130, 0.04), 0 2px 6px -1px rgba(0, 0, 0, 0.02);
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  display: flex;
  flex-direction: column;
}
.jitter-block:hover {
  transform: translateY(-6px) scale(1.008);
  border-color: rgba(8, 59, 130, 0.2);
  box-shadow: 0 20px 40px -12px rgba(8, 59, 130, 0.12), 0 4px 12px -2px rgba(0, 0, 0, 0.04);
}

.jitter-block-dark {
  background: linear-gradient(135deg, #07162C 0%, #083B82 100%);
  color: #FFFFFF;
  border-color: rgba(255, 255, 255, 0.1);
}
.jitter-block-dark h2, .jitter-block-dark h3, .jitter-block-dark h4 {
  color: #FFFFFF !important;
}

.jitter-block-accent {
  background: linear-gradient(135deg, #FFF5F5 0%, #FFFFFF 100%);
  border-color: rgba(227, 27, 35, 0.15);
}

/* Pill Tags */
.jitter-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 4px 12px;
  border-radius: 20px;
  margin-bottom: 16px;
  width: fit-content;
}
.jitter-tag-blue {
  background: rgba(8, 59, 130, 0.08);
  color: var(--brand-blue);
  border: 1px solid rgba(8, 59, 130, 0.15);
}
.jitter-tag-red {
  background: rgba(227, 27, 35, 0.08);
  color: var(--brand-red);
  border: 1px solid rgba(227, 27, 35, 0.15);
}
.jitter-tag-green {
  background: rgba(16, 185, 129, 0.1);
  color: #059669;
  border: 1px solid rgba(16, 185, 129, 0.2);
}

/* Sequential Reveal Animation Classes */
@keyframes jitterFadeUp {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@keyframes jitterScale {
  from {
    opacity: 0;
    transform: scale(0.92);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes jitterPulseGlow {
  0%, 100% {
    box-shadow: 0 0 0 0 rgba(227, 27, 35, 0.2);
  }
  50% {
    box-shadow: 0 0 24px 6px rgba(227, 27, 35, 0.35);
  }
}
@keyframes jitterFloatSlow {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
}

.anim-delay-1 { animation: jitterFadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both; }
.anim-delay-2 { animation: jitterFadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both; }
.anim-delay-3 { animation: jitterFadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both; }
.anim-delay-4 { animation: jitterFadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.4s both; }

/* Interactive Showcase Mockup Block */
.jitter-mockup {
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid rgba(8, 59, 130, 0.1);
  box-shadow: 0 12px 30px -8px rgba(8, 59, 130, 0.12);
  position: relative;
  transition: transform 0.35s ease;
}
.jitter-mockup:hover {
  transform: scale(1.02);
}

/* Bento Stat Highlight */
.bento-stat-num {
  font-family: var(--font-heading);
  font-size: 2.8rem;
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.02em;
  margin-bottom: 6px;
}

@media (max-width: 992px) {
  .jitter-hero-grid {
    grid-template-columns: 1fr;
  }
  .bento-col-4, .bento-col-6, .bento-col-8 {
    grid-column: span 12;
  }
}

/* ==========================================================================
   JITTER-STYLE MODERN BENTO BLOCKS & MOTION UI SYSTEM
   Inspired by https://jitter.video/template/landing-page-blocks/
   ========================================================================== */
.jitter-hero-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 32px;
  align-items: center;
}

/* Bento Grid System */
.bento-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 24px;
}
.bento-col-4 { grid-column: span 4; }
.bento-col-6 { grid-column: span 6; }
.bento-col-8 { grid-column: span 8; }
.bento-col-12 { grid-column: span 12; }

/* Jitter-Style Modular Block */
.jitter-block {
  background: #FFFFFF;
  border: 1px solid rgba(8, 59, 130, 0.08);
  border-radius: 20px;
  padding: 32px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 4px 20px -2px rgba(8, 59, 130, 0.04), 0 2px 6px -1px rgba(0, 0, 0, 0.02);
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  display: flex;
  flex-direction: column;
}
.jitter-block:hover {
  transform: translateY(-6px) scale(1.008);
  border-color: rgba(8, 59, 130, 0.2);
  box-shadow: 0 20px 40px -12px rgba(8, 59, 130, 0.12), 0 4px 12px -2px rgba(0, 0, 0, 0.04);
}

.jitter-block-dark {
  background: linear-gradient(135deg, #07162C 0%, #083B82 100%);
  color: #FFFFFF;
  border-color: rgba(255, 255, 255, 0.1);
}
.jitter-block-dark h2, .jitter-block-dark h3, .jitter-block-dark h4 {
  color: #FFFFFF !important;
}

.jitter-block-accent {
  background: linear-gradient(135deg, #FFF5F5 0%, #FFFFFF 100%);
  border-color: rgba(227, 27, 35, 0.15);
}

/* Pill Tags */
.jitter-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 4px 12px;
  border-radius: 20px;
  margin-bottom: 16px;
  width: fit-content;
}
.jitter-tag-blue {
  background: rgba(8, 59, 130, 0.08);
  color: var(--brand-blue);
  border: 1px solid rgba(8, 59, 130, 0.15);
}
.jitter-tag-red {
  background: rgba(227, 27, 35, 0.08);
  color: var(--brand-red);
  border: 1px solid rgba(227, 27, 35, 0.15);
}
.jitter-tag-green {
  background: rgba(16, 185, 129, 0.1);
  color: #059669;
  border: 1px solid rgba(16, 185, 129, 0.2);
}

/* Sequential Reveal Animation Classes */
@keyframes jitterFadeUp {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@keyframes jitterScale {
  from {
    opacity: 0;
    transform: scale(0.92);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes jitterPulseGlow {
  0%, 100% {
    box-shadow: 0 0 0 0 rgba(227, 27, 35, 0.2);
  }
  50% {
    box-shadow: 0 0 24px 6px rgba(227, 27, 35, 0.35);
  }
}
@keyframes jitterFloatSlow {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
}

.anim-delay-1 { animation: jitterFadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both; }
.anim-delay-2 { animation: jitterFadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both; }
.anim-delay-3 { animation: jitterFadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both; }
.anim-delay-4 { animation: jitterFadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.4s both; }

/* Interactive Showcase Mockup Block */
.jitter-mockup {
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid rgba(8, 59, 130, 0.1);
  box-shadow: 0 12px 30px -8px rgba(8, 59, 130, 0.12);
  position: relative;
  transition: transform 0.35s ease;
}
.jitter-mockup:hover {
  transform: scale(1.02);
}

/* Bento Stat Highlight */
.bento-stat-num {
  font-family: var(--font-heading);
  font-size: 2.8rem;
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.02em;
  margin-bottom: 6px;
}

@media (max-width: 992px) {
  .jitter-hero-grid {
    grid-template-columns: 1fr;
  }
  .bento-col-4, .bento-col-6, .bento-col-8 {
    grid-column: span 12;
  }
}

/* ==========================================================================
   CARDS, GRIDS & TECHNICAL SECTIONS
   ========================================================================== */
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 28px;
}
.white-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  padding: 30px;
  box-shadow: var(--shadow-sm);
  transition: var(--transition);
  display: flex;
  flex-direction: column;
}
.white-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  border-color: var(--brand-blue);
}
.card-top-red {
  border-top: 4px solid var(--brand-red);
}
.card-top-blue {
  border-top: 4px solid var(--brand-blue);
}

/* Spec Table */
.specs-table {
  width: 100%;
  border-collapse: collapse;
  margin: 20px 0;
  font-size: 0.9375rem;
}
.specs-table th {
  background: var(--bg-subtle);
  color: var(--brand-blue);
  font-weight: 700;
  text-align: left;
  padding: 12px 16px;
  border: 1px solid var(--border-color);
}
.specs-table td {
  padding: 12px 16px;
  border: 1px solid var(--border-color);
  color: var(--text-body);
}
.specs-table tr:nth-child(even) {
  background: #FAFAFA;
}

/* Dimension Badges */
.dim-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  background: var(--bg-subtle);
  border: 1px solid var(--border-color);
  padding: 4px 10px;
  border-radius: var(--radius-sm);
  color: var(--brand-blue-dark);
  font-weight: 700;
}

/* Form Styles */
.form-group {
  margin-bottom: 20px;
}
.form-label {
  display: block;
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--text-dark);
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.form-control {
  width: 100%;
  background: #FFFFFF;
  border: 1.5px solid var(--border-strong);
  color: var(--text-dark);
  padding: 12px 16px;
  font-family: var(--font-body);
  font-size: 1rem;
  border-radius: var(--radius-sm);
  transition: var(--transition);
}
.form-control:focus {
  border-color: var(--brand-red);
  box-shadow: 0 0 0 3px var(--brand-red-light);
}

/* ==========================================================================
   FOOTER (BRIGHT & PRESTIGIOUS)
   ========================================================================== */
.site-footer {
  background: #FFFFFF;
  border-top: 4px solid var(--brand-red);
  color: var(--text-body);
  padding: 70px 0 30px;
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.03);
}
.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1.2fr 1.5fr;
  gap: 40px;
  margin-bottom: 50px;
}
.footer-title {
  font-family: var(--font-heading);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--brand-blue);
  margin-bottom: 20px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  position: relative;
}
.footer-title::after {
  content: '';
  position: absolute;
  bottom: -6px;
  left: 0;
  width: 32px;
  height: 2px;
  background: var(--brand-red);
}
.footer-links {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.footer-links a {
  color: var(--text-body);
  text-decoration: none;
  font-size: 0.9375rem;
  transition: color 0.2s, transform 0.2s;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.footer-links a:hover {
  color: var(--brand-red);
  transform: translateX(4px);
}
.footer-bottom {
  padding-top: 24px;
  border-top: 1px solid var(--border-color);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  font-size: 0.875rem;
  color: var(--text-muted);
}

/* Floating WhatsApp Button */
.whatsapp-float {
  position: fixed;
  bottom: 28px;
  right: 28px;
  background: #25D366;
  color: #fff;
  width: 58px;
  height: 58px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 24px rgba(37, 211, 102, 0.4);
  z-index: 999;
  text-decoration: none;
  transition: transform 0.25s, box-shadow 0.25s;
}
.whatsapp-float:hover {
  transform: scale(1.1);
  box-shadow: 0 12px 28px rgba(37, 211, 102, 0.6);
}

/* Responsive */
@media (max-width: 1080px) {
  .nav-list {
    display: none;
    position: fixed;
    top: 80px;
    left: 0;
    right: 0;
    background: #ffffff;
    flex-direction: column;
    align-items: stretch;
    padding: 24px;
    box-shadow: var(--shadow-xl);
    border-bottom: 2px solid var(--border-color);
    max-height: calc(100vh - 80px);
    overflow-y: auto;
    gap: 8px;
  }
  .nav-list.open {
    display: flex !important;
  }
  .dropdown-menu {
    position: static;
    opacity: 1;
    visibility: visible;
    transform: none;
    box-shadow: none;
    border: 1px solid rgba(8, 59, 130, 0.08);
    background: #F8FAFC;
    margin-top: 6px;
    margin-left: 12px;
  }
  .mobile-toggle-btn {
    display: inline-flex;
  }
  .footer-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 768px) {
  .footer-grid {
    grid-template-columns: 1fr;
  }
  .brand-name {
    font-size: 1.35rem;
  }
  .brand-tagline {
    font-size: 0.55rem;
  }
}
`;

// Write CSS files
fs.writeFileSync('css/style.css', sharedCSS, 'utf8');
fs.writeFileSync('style.css', sharedCSS, 'utf8');
fs.writeFileSync('seepl_website/css/style.css', sharedCSS, 'utf8');
fs.writeFileSync('seepl_website/style.css', sharedCSS, 'utf8');

function renderPage(activePage, pageTitle, metaDesc, content) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${pageTitle} | Saravanan Electricals & Engineering Pvt. Ltd.</title>
  <meta name="description" content="${metaDesc}">
  
  <link rel="icon" type="image/png" href="assets/a4112a903326fb15a3acdf482df4effa.png">

  <!-- Elegant Professional Typography: Cinzel (Classic Serif Brand), Outfit (Modern Headlines), Plus Jakarta Sans (Body), JetBrains Mono (Tech) -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700;800;900&family=Outfit:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600;700&display=swap" rel="stylesheet">

  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <!-- Accessibility Skip Link -->
  <a href="#main-content" class="skip-link">Skip to primary content</a>

  <!-- TOP UTILITY BAR -->
  <aside class="topbar" aria-label="Quick contact & certifications">
    <div class="container topbar-wrapper">
      <div class="topbar-contact-items">
        <span><i data-lucide="map-pin" style="width:14px;height:14px;color:var(--brand-red);"></i> Sriperumbudur, Tamil Nadu</span>
        <a href="tel:+919500020492"><i data-lucide="phone" style="width:14px;height:14px;color:var(--brand-blue);"></i> +91 95000 20492</a>
        <a href="tel:+919884843211">+91 98848 43211</a>
        <a href="mailto:info@seepl.in"><i data-lucide="mail" style="width:14px;height:14px;color:var(--brand-red);"></i> info@seepl.in</a>
      </div>
      <div class="topbar-badges">
        <span class="pill-badge pill-badge-gold"><i data-lucide="shield-check" style="width:12px;height:12px"></i> ISO 9001:2015</span>
        <span class="pill-badge pill-badge-blue">ESA Grade Licensed</span>
        <span class="pill-badge" style="background:var(--brand-red-light);color:var(--brand-red);border:1px solid rgba(227,27,35,0.2);">ABB ArTu K Licensed</span>
      </div>
    </div>
  </aside>

  <!-- STICKY MAIN HEADER WITH RE-ENGINEERED TEXT & VECTOR BRAND LOGO -->
  <header class="site-header" role="banner">
    <div class="container header-container">
      <a href="index.html" class="brand-identity-link" aria-label="Saravanan Electricals and Engineering Pvt. Ltd. Homepage">
        <!-- Exact Emblem Vector Matching User Image -->
        <svg class="brand-emblem-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <!-- Teal Ring -->
          <circle cx="50" cy="50" r="41" stroke="#008AA8" stroke-width="9" />
          <!-- Blue horizontal bridge -->
          <rect x="36" y="44" width="28" height="11" fill="#0A3B88" rx="2" />
          <!-- Lightning Bolt 'S' in Red -->
          <polygon points="46,9 69,9 43,49 65,49 23,91 39,53 21,53" fill="#E31B23" />
        </svg>
        <div class="brand-typography">
          <span class="brand-name" aria-label="SARAVANAN">
            <span>S</span><span>A</span><span>R</span><span>A</span><span>V</span><span>A</span><span>N</span><span>A</span><span>N</span>
          </span>
          <span class="brand-tagline">ELECTRICALS AND ENGINEERING PVT. LTD</span>
        </div>
      </a>

      <!-- Mobile Menu Toggle Button -->
      <button class="mobile-toggle-btn" id="mobile-nav-toggle" aria-expanded="false" aria-label="Toggle navigation menu">
        <i data-lucide="menu" style="width:20px;height:20px"></i>
        <span>Menu</span>
      </button>

      <!-- Main Navigation Menu: Clean Kovaion-Style Architecture -->
      <nav class="main-nav" role="navigation" aria-label="Main Navigation">
        <ul class="nav-list" id="main-nav-list">
          <li class="nav-item">
            <a href="index.html" class="nav-link ${activePage === 'home' ? 'active' : ''}">Home</a>
          </li>

          <!-- Company Dropdown -->
          <li class="nav-item">
            <a href="about.html" class="nav-link ${activePage === 'about' || activePage === 'clients-awards' ? 'active' : ''}">
              <span>Company</span>
              <i data-lucide="chevron-down" class="nav-arrow"></i>
            </a>
            <ul class="dropdown-menu">
              <li>
                <a href="about.html" class="dropdown-link">
                  <div class="dropdown-icon"><i data-lucide="building-2" style="width:16px;height:16px"></i></div>
                  <div>
                    <span class="dropdown-title">About Our Company</span>
                    <span class="dropdown-desc">Leadership, ISO 9001:2015 & CEIG cell</span>
                  </div>
                </a>
              </li>
              <li>
                <a href="clients-awards.html" class="dropdown-link">
                  <div class="dropdown-icon"><i data-lucide="award" style="width:16px;height:16px"></i></div>
                  <div>
                    <span class="dropdown-title">Clients & Awards</span>
                    <span class="dropdown-desc">Nelcast, Kaleesuwari & ABB Partner plaques</span>
                  </div>
                </a>
              </li>
              <li>
                <a href="projects.html" class="dropdown-link">
                  <div class="dropdown-icon"><i data-lucide="folder-check" style="width:16px;height:16px"></i></div>
                  <div>
                    <span class="dropdown-title">Delivered Projects</span>
                    <span class="dropdown-desc">250+ substations & manufacturing plants</span>
                  </div>
                </a>
              </li>
            </ul>
          </li>

          <!-- Manufacturing & Switchboards Dropdown -->
          <li class="nav-item">
            <a href="lt-panels.html" class="nav-link ${activePage === 'lt-panels' || activePage === '3d-studio' ? 'active' : ''}">
              <span>Switchboards</span>
              <span class="nav-badge-pill badge-3d">3D</span>
              <i data-lucide="chevron-down" class="nav-arrow"></i>
            </a>
            <ul class="dropdown-menu" style="min-width: 320px;">
              <li>
                <a href="lt-panels.html" class="dropdown-link">
                  <div class="dropdown-icon"><i data-lucide="cpu" style="width:16px;height:16px"></i></div>
                  <div>
                    <span class="dropdown-title">LT Panel Board Manufacturing</span>
                    <span class="dropdown-desc">30,000 sq.ft plant, ABB ArTu K licensed partner</span>
                  </div>
                </a>
              </li>
              <li>
                <a href="3d-panel-studio.html" class="dropdown-link">
                  <div class="dropdown-icon" style="background: linear-gradient(135deg, #E31B23, #F97316); color:#fff;"><i data-lucide="box" style="width:16px;height:16px"></i></div>
                  <div>
                    <span class="dropdown-title">3D Panel Engineering Studio <span class="nav-badge-pill badge-3d">Interactive</span></span>
                    <span class="dropdown-desc">Multi-angle inside/outside views & live dimensions</span>
                  </div>
                </a>
              </li>
            </ul>
          </li>

          <!-- Engineering & Services Dropdown -->
          <li class="nav-item">
            <a href="mep-contracting.html" class="nav-link ${activePage === 'mep' || activePage === 'services' ? 'active' : ''}">
              <span>Services</span>
              <i data-lucide="chevron-down" class="nav-arrow"></i>
            </a>
            <ul class="dropdown-menu" style="min-width: 320px;">
              <li>
                <a href="mep-contracting.html" class="dropdown-link">
                  <div class="dropdown-icon"><i data-lucide="wrench" style="width:16px;height:16px"></i></div>
                  <div>
                    <span class="dropdown-title">MEP Engineering & Contracting</span>
                    <span class="dropdown-desc">Single-point EPC delivery for heavy industrial plants</span>
                  </div>
                </a>
              </li>
              <li>
                <a href="services.html" class="dropdown-link">
                  <div class="dropdown-icon"><i data-lucide="layers" style="width:16px;height:16px"></i></div>
                  <div>
                    <span class="dropdown-title">10 Specialized Disciplines</span>
                    <span class="dropdown-desc">HT yards, 220kV, HVAC, fire fighting & cleanrooms</span>
                  </div>
                </a>
              </li>
            </ul>
          </li>

          <li class="nav-item">
            <a href="careers.html" class="nav-link ${activePage === 'careers' ? 'active' : ''}">
              <span>Careers</span>
              <span class="nav-badge-pill badge-hiring">HIRING</span>
            </a>
          </li>

          <li class="nav-item">
            <a href="contact.html" class="nav-link ${activePage === 'contact' ? 'active' : ''}">Contact</a>
          </li>

          <!-- High-Contrast Enterprise CTA Button (Kovaion style) -->
          <li class="nav-item" style="margin-left: 10px;">
            <a href="estimator.html" class="btn btn-red" style="min-height: 42px; padding: 10px 22px; font-size: 0.875rem; border-radius: 8px; font-weight: 700; box-shadow: 0 4px 14px rgba(227, 27, 35, 0.28);">
              <span>Get a Quote</span>
              <i data-lucide="arrow-right" style="width:15px;height:15px;margin-left:4px;"></i>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </header>

  <main id="main-content">
    ${content}
  </main>

  <!-- FOOTER -->
  <footer class="site-footer" role="contentinfo">
    <div class="container">
      <div class="footer-grid">
        <!-- Col 1: Brand -->
        <div>
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">
            <svg class="brand-emblem-svg" viewBox="0 0 100 100" fill="none" style="width:44px;height:44px;">
              <circle cx="50" cy="50" r="41" stroke="#008AA8" stroke-width="9" />
              <rect x="36" y="44" width="28" height="11" fill="#0A3B88" rx="2" />
              <polygon points="46,9 69,9 43,49 65,49 23,91 39,53 21,53" fill="#E31B23" />
            </svg>
            <div>
              <div class="brand-name" style="font-size:1.35rem;" aria-label="SARAVANAN">
                <span>S</span><span>A</span><span>R</span><span>A</span><span>V</span><span>A</span><span>N</span><span>A</span><span>N</span>
              </div>
              <div style="font-family:var(--font-logo);font-size:0.6rem;font-weight:800;color:var(--brand-blue);margin-top:2px;">ELECTRICALS &amp; ENGINEERING PVT. LTD</div>
            </div>
          </div>
          <p style="font-size:0.9375rem;color:var(--text-body);line-height:1.65;margin-bottom:20px;">
            Leading manufacturer of LT electrical switchboards, certified ABB ArTu K licence partner, and turnkey electro-mechanical MEP engineering contracting company based in Sriperumbudur, Tamil Nadu.
          </p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <span class="pill-badge pill-badge-blue">ISO 9001:2015</span>
            <span class="pill-badge pill-badge-gold">ESA Grade Licensed</span>
            <span class="pill-badge" style="background:var(--brand-red-light);color:var(--brand-red);">ABB ArTu K</span>
          </div>
        </div>

        <!-- Col 2: Core Pages -->
        <div>
          <h4 class="footer-title">Pages</h4>
          <ul class="footer-links">
            <li><a href="index.html"><i data-lucide="chevron-right" style="width:14px;height:14px;color:var(--brand-red);"></i> Home</a></li>
            <li><a href="about.html"><i data-lucide="chevron-right" style="width:14px;height:14px;color:var(--brand-red);"></i> About Our Company</a></li>
            <li><a href="lt-panels.html"><i data-lucide="chevron-right" style="width:14px;height:14px;color:var(--brand-red);"></i> LT Panel Manufacturing</a></li>
            <li><a href="3d-panel-studio.html"><i data-lucide="chevron-right" style="width:14px;height:14px;color:var(--brand-red);"></i> 3D Panel Studio</a></li>
            <li><a href="mep-contracting.html"><i data-lucide="chevron-right" style="width:14px;height:14px;color:var(--brand-red);"></i> MEP Contracting</a></li>
            <li><a href="careers.html"><i data-lucide="chevron-right" style="width:14px;height:14px;color:var(--brand-red);"></i> Careers (We're Hiring!)</a></li>
            <li><a href="estimator.html"><i data-lucide="chevron-right" style="width:14px;height:14px;color:var(--brand-red);"></i> Instant Quotation</a></li>
          </ul>
        </div>

        <!-- Col 3: Services -->
        <div>
          <h4 class="footer-title">10 Disciplines</h4>
          <ul class="footer-links">
            <li><a href="services.html#ht-works"><i data-lucide="chevron-right" style="width:14px;height:14px;color:var(--brand-blue);"></i> HT Works & 220kV Yards</a></li>
            <li><a href="services.html#electrical"><i data-lucide="chevron-right" style="width:14px;height:14px;color:var(--brand-blue);"></i> Plant Electrical Works</a></li>
            <li><a href="services.html#hvac"><i data-lucide="chevron-right" style="width:14px;height:14px;color:var(--brand-blue);"></i> HVAC & Ducting</a></li>
            <li><a href="services.html#fire"><i data-lucide="chevron-right" style="width:14px;height:14px;color:var(--brand-blue);"></i> Fire Hydrant & Sprinklers</a></li>
            <li><a href="services.html#piping"><i data-lucide="chevron-right" style="width:14px;height:14px;color:var(--brand-blue);"></i> Compressor Air Piping</a></li>
            <li><a href="services.html#liaisoning"><i data-lucide="chevron-right" style="width:14px;height:14px;color:var(--brand-blue);"></i> CEIG & Statutory Approvals</a></li>
          </ul>
        </div>

        <!-- Col 4: Contact -->
        <div>
          <h4 class="footer-title">Head Office & Works</h4>
          <p style="font-size:0.9375rem;color:var(--text-body);line-height:1.65;margin-bottom:12px;">
            <b>Saravanan Electricals & Engineering Pvt. Ltd.</b><br>
            91/B Chettipedu Industrial Estate, Mevalurkuppam, Sriperumbudur Tk, Kanchipuram Dt. 602 105, Tamil Nadu<br>
            <span style="font-size:0.85rem;color:var(--text-muted);">(Near Apollo Engineering College)</span>
          </p>
          <p style="font-size:0.9375rem;line-height:1.75;">
            <b>Phone:</b> <a href="tel:+919500020492" style="color:var(--brand-blue);font-weight:700;text-decoration:none;">95000 20492</a> / <a href="tel:+919884843211" style="color:var(--brand-blue);font-weight:700;text-decoration:none;">98848 43211</a><br>
            <b>Email:</b> <a href="mailto:info@seepl.in" style="color:var(--brand-red);font-weight:600;text-decoration:none;">info@seepl.in</a><br>
            <b>Support:</b> <a href="mailto:saravananelectricals2013@gmail.com" style="color:var(--text-body);text-decoration:none;">saravananelectricals2013@gmail.com</a>
          </p>
        </div>
      </div>

      <div class="footer-bottom">
        <div>
          © 2026 Saravanan Electricals & Engineering Pvt. Ltd. All rights reserved.
        </div>
        <div style="display:flex;gap:18px;align-items:center;">
          <span>ISO 9001:2015 Certified</span>
          <span>•</span>
          <span>Licensed ESA Grade Contractor</span>
          <span>•</span>
          <a href="contact.html" style="color:var(--brand-blue);text-decoration:none;font-weight:600;">Contact Us</a>
        </div>
      </div>
    </div>
  </footer>

  <!-- Floating WhatsApp CTA -->
  <a href="https://wa.me/919500020492" target="_blank" rel="noopener noreferrer" class="whatsapp-float" aria-label="Direct WhatsApp Message" title="Chat on WhatsApp">
    <i data-lucide="message-circle" style="width:30px;height:30px"></i>
  </a>

  <!-- Lucide Icons & Shared JS -->
  <script src="https://unpkg.com/lucide@latest"></script>
  <script>
    if (window.lucide) lucide.createIcons();
    const toggle = document.getElementById('mobile-nav-toggle');
    const navList = document.getElementById('main-nav-list');
    toggle?.addEventListener('click', () => {
      const open = navList.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });
  </script>
</body>
</html>`;
}

function writePage(filename, html) {
  fs.writeFileSync(path.resolve(filename), html, 'utf8');
  fs.writeFileSync(path.resolve('seepl_website', filename), html, 'utf8');
  console.log(`Generated: ${filename}`);
}

// Export for page generators
module.exports = { renderPage, writePage };
