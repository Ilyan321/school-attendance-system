# 🏛️ AttendancePro: Institutional Attendance Terminal

[![Next.js](https://img.shields.io/badge/Next.js-15.0-black?style=flat&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![Design System](https://img.shields.io/badge/Design-Neo--Minimalist%20Terminal-0047FF)](design.md)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

> **AttendancePro** is a high-precision, keyboard-first School Attendance & Student Telemetry System designed for educational institutions that demand speed, density, and zero-slop data collection.

---

## 📐 Design Philosophy: Neo-Minimalist Precision

Most modern institutional software suffers from "Dashboard Bloat"—excessive whitespace, slow rounded cards, nested dropdowns, and heavy animations that waste faculty time. AttendancePro rejects this in favor of a **Terminal-grade UI**:

* **Strict 0px Border-Radius:** Every container, button, tag, and modal is a crisp, sharp-edged geometric rectangle.
* **Zero Drop-Shadows & Zero Gradients:** Depth and hierarchy are established exclusively through 1px hairline borders (`#E5E7EB`) and typographic weight.
* **High Information Density:** Compact data tables display 3x more students per viewport without cognitive friction.
* **3-Color Tri-State System:**
  * **Surface:** Matte Off-White (`#F8F9FA`)
  * **Structure & Text:** Deep Charcoal (`#1A1A1A`)
  * **Active Telemetry:** Electric Cobalt (`#0047FF`)

---

## ⚡ Core Architecture & Functional Modules

```
┌────────────────────────────────────────────────────────┐
│               AttendancePro Portal Router              │
└───────────────┬────────────────────────┬───────────────┘
                │                        │
       ┌────────▼────────┐      ┌────────▼────────┐
       │  Admin Gateway  │      │ Teacher Gateway │
       └────────┬────────┘      └────────┬────────┘
                │                        │
       ┌────────▼────────┐      ┌────────▼────────┐
       │ Analytics Engine│      │ Attendance Grid │
       │ Truancy Alerts  │      │ 3-Way Toggles   │
       │ CSV Export      │      │ Sub-60s Rollcall│
       └─────────────────┘      └─────────────────┘
```

### 1. 🚦 Portal Router & Health Telemetry
* Instant role-based routing between Department Heads and Faculty Members.
* Real-time node ping and connection latency indicators (`OPERATIONAL // 14ms`).
* System-wide emergency announcement broadcast ticker.

### 2. ⚡ High-Velocity Teacher Attendance Matrix
* **3-Way State Machine:** Immediate toggle between `PRESENT`, `ABSENT`, and `LATE` states with single keystroke/click ergonomics.
* **60-Second Rollcall Benchmark:** Designed so an instructor can record and verify a 30-student class in under 60 seconds.
* **Session Filtering:** Real-time course and date segmentation (e.g., *CS-101: Advanced Calculus II*).

### 3. 📊 Admin Analytics & Institutional Oversight
* **Real-time Truancy Tracking:** Automatic flagging of persistent absences and attendance dips below 80%.
* **7-Day Attendance Sparklines:** High-density weekly attendance trend graphs.
* **Class Roster Inspection:** Full CRUD table with real-time enrollment ratios and faculty assignment metrics.
* **Data Portability:** Instant 1-click CSV export ready for SIS (Student Information System) integration.

---

## 🛠️ Tech Stack & Directory Structure

* **Framework:** Next.js 15 (App Router, Server & Client Components)
* **Language:** TypeScript 5.0 (Strict mode enabled)
* **Styling:** Tailwind CSS + Custom Hairline Border Utility Classes
* **Iconography:** Google Material Symbols (High-precision line variants)

```text
school-attendance-system/
├── PRD.md                     # Institutional Product Requirements Document
├── design.md                  # Complete Neo-Minimalist design specification & mockups
├── src/
│   └── app/
│       ├── layout.tsx         # Global layout & font definitions (Geist Sans / Mono)
│       ├── page.tsx           # Entry Portal Router & telemetry dashboard
│       ├── auth/
│       │   └── page.tsx       # Unified multi-role authentication gateway
│       └── dashboard/
│           ├── admin/
│           │   └── page.tsx   # Admin overview, truancy tracking & data export
│           └── teacher/
│               └── page.tsx   # Teacher attendance matrix & fast rollcall grid
└── tsconfig.json
```

---

## 🚀 Getting Started

### Prerequisites
* Node.js 18.x or higher
* npm, pnpm, or bun

### Installation
```bash
# Clone the repository
git clone https://github.com/Ilyan321/school-attendance-system.git

# Navigate to project root
cd school-attendance-system

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:3000` in your browser.

---

## 📄 License

Distributed under the MIT License. Built with precision by [Ilyan Khan](https://github.com/Ilyan321).
