# Project PRD: AttendancePro System

## 1. Executive Summary
**AttendancePro** is a high-precision, web-based School Attendance Management System designed for educational institutions requiring a rigorous, data-driven approach to student tracking. The system emphasizes a "Terminal-grade" interface—prioritizing density, speed, and clarity through a strict Neo-Minimalist aesthetic.

## 2. Design Philosophy: Neo-Minimalist Precision
The visual language is defined by institutional authority and functional efficiency.
- **Geometry:** 0px border-radius. Every element is a sharp-edged rectangle.
- **Color Palette:** 
    - **Surface:** Matte Off-White (`#F8F9FA`) for background clarity.
    - **Structure/Type:** Deep Charcoal (`#1A1A1A`) for high-contrast legibility.
    - **Action:** Electric Cobalt (`#0047FF`) used exclusively for active states, interactive buttons, and functional indicators.
- **Constraints:** Zero gradients, zero shadows, zero blur. Depth is communicated solely through 1px crisp borders (`#E5E7EB`) and typographic weight.

## 3. Core Functional Modules

### 3.1. Portal Router (Entry Point)
- **Announcement Ticker:** Real-time school-wide emergency or info banner.
- **Role-Based Access:** High-contrast cards directing users to Admin or Teacher portals.
- **System Status:** Global uptime and node status indicator to ensure technical reliability.

### 3.2. Unified Authentication (Secure Access)
- **Multi-Role Login:** Integrated role selection (Teacher/Admin).
- **Security Hooks:** Ready for Supabase/OAuth integration with "SSO Hooks" for Google and Microsoft.
- **Audit Logging:** System-level tracking of all "Terminal Access" attempts.

### 3.3. Teacher Attendance Matrix
- **Session Control:** Filtering by Current Date and Active Class (e.g., "Grade 10 - Mathematics").
- **3-Way Toggle Logic:** High-speed attendance marking via "Present," "Absent," and "Late" states.
- **Data Integrity Check:** A dedicated footer section ensuring all changes are logged with timestamps and geolocation for institutional compliance.

### 3.4. Admin Analytics & Global Management
- **Key Metrics:** Real-time calculation of Today's Attendance %, Total Absences, and Flagged Truancy.
- **Class Management:** High-density table for monitoring active class enrollments, teacher assignments, and attendance trends.
- **Data Portability:** Integrated "Export CSV" and "Add Class" functionalities.

## 4. Technical Architecture Requirements
- **Frontend:** Responsive HTML5/Tailwind CSS utilizing a utility-first approach for strict adherence to the 0px radius constraint.
- **Data Binding:** Component structures designed to map 1:1 with PostgreSQL/Supabase JSON objects.
- **Typography:** Primary use of Hanken Grotesk for its clean, geometric properties.

## 5. Success Metrics
- **Input Speed:** Reducing the time for a teacher to mark a class of 30 students to under 60 seconds.
- **Data Clarity:** Zero ambiguity in attendance status through high-contrast color-coding.
- **Compliance:** Full audit trail for every attendance modification.
