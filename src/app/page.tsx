"use client";

import Link from "next/link";

export default function PortalRouter() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-background text-primary select-none">
      {/* Announcement Ticker */}
      <header className="w-full bg-secondary text-on-secondary overflow-hidden h-10 flex items-center z-50">
        <div className="whitespace-nowrap ticker-animation font-mono text-xs uppercase flex gap-20 items-center">
          <span>ANN: EMERGENCY WEATHER DRILL SCHEDULED FOR FRIDAY 14:00. ALL STAFF REPORT TO DESIGNATED AREAS.</span>
          <span>DATA: ATTENDANCE RESYNC COMPLETED FOR Q3 TERMINALS.</span>
          <span>MSG: NEW STUDENT REGISTRATION IS NOW OPEN FOR THE UPCOMING ACADEMIC SEMESTER.</span>
          <span>ANN: SYSTEM MAINTENANCE WINDOW COMMENCING SATURDAY 22:00.</span>
          {/* Duplicated for seamless looping */}
          <span>ANN: EMERGENCY WEATHER DRILL SCHEDULED FOR FRIDAY 14:00. ALL STAFF REPORT TO DESIGNATED AREAS.</span>
          <span>DATA: ATTENDANCE RESYNC COMPLETED FOR Q3 TERMINALS.</span>
          <span>MSG: NEW STUDENT REGISTRATION IS NOW OPEN FOR THE UPCOMING ACADEMIC SEMESTER.</span>
          <span>ANN: SYSTEM MAINTENANCE WINDOW COMMENCING SATURDAY 22:00.</span>
        </div>
      </header>

      {/* Top Navigation Bar */}
      <nav className="bg-white text-primary border-b border-outline-variant flex justify-between items-center w-full px-8 md:px-12 h-16 sticky top-0 z-40">
        <div className="font-mono text-lg font-bold tracking-tighter flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
            security
          </span>
          AttendancePro
        </div>
        <div className="hidden md:flex items-center gap-6">
          <span className="text-secondary border-b-2 border-secondary pb-1 font-mono text-xs font-semibold tracking-wider cursor-pointer">
            PORTAL ROUTER
          </span>
          <a className="text-on-surface-variant hover:bg-surface-container-high transition-colors font-mono text-xs px-2 py-1" href="#status">
            SYSTEM STATUS
          </a>
          <a className="text-on-surface-variant hover:bg-surface-container-high transition-colors font-mono text-xs px-2 py-1" href="#quick-scan">
            QUICK SCAN
          </a>
        </div>
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined cursor-pointer hover:bg-surface-container-high p-2 transition-colors">
            notifications
          </span>
          <span className="material-symbols-outlined cursor-pointer hover:bg-surface-container-high p-2 transition-colors">
            account_circle
          </span>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow container mx-auto px-4 md:px-12 py-16 max-w-7xl">
        {/* Hero Section */}
        <div className="mb-12 max-w-2xl">
          <h1 className="font-mono text-3xl font-extrabold tracking-tight mb-4 uppercase">
            Precision Grade Terminal
          </h1>
          <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
            Select your designated access point to proceed. This terminal is monitored and restricted to authorized Institutional Attendance Systems personnel only.
          </p>
        </div>

        {/* Portal Router Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {/* Admin Portal Card */}
          <Link
            href="/auth?role=admin"
            className="hairline-border bg-white p-8 transition-all duration-200 group flex flex-col justify-between min-h-[380px] hover:bg-primary hover:text-white hover:border-primary"
          >
            <div>
              <span 
                className="material-symbols-outlined text-secondary text-5xl mb-6 transition-colors group-hover:text-white" 
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                admin_panel_settings
              </span>
              <h2 className="font-mono text-xl font-bold uppercase tracking-tight mb-3">
                Admin Portal
              </h2>
              <p className="text-sm opacity-80 max-w-sm leading-relaxed">
                Comprehensive oversight for department heads. Manage staff logs, institutional reporting, and system-wide configurations.
              </p>
            </div>
            <div className="flex items-center justify-between mt-8">
              <span className="font-mono text-xs tracking-widest uppercase opacity-60">
                Entry Protocol 01A
              </span>
              <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">
                arrow_forward
              </span>
            </div>
          </Link>

          {/* Teacher Portal Card */}
          <Link
            href="/auth?role=teacher"
            className="hairline-border bg-white p-8 transition-all duration-200 group flex flex-col justify-between min-h-[380px] hover:bg-primary hover:text-white hover:border-primary"
          >
            <div>
              <span 
                className="material-symbols-outlined text-secondary text-5xl mb-6 transition-colors group-hover:text-white" 
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                person_book
              </span>
              <h2 className="font-mono text-xl font-bold uppercase tracking-tight mb-3">
                Teacher Portal
              </h2>
              <p className="text-sm opacity-80 max-w-sm leading-relaxed">
                Daily attendance tracking and classroom management. Quick-scan student IDs and generate real-time period logs.
              </p>
            </div>
            <div className="flex items-center justify-between mt-8">
              <span className="font-mono text-xs tracking-widest uppercase opacity-60">
                Entry Protocol 02B
              </span>
              <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">
                arrow_forward
              </span>
            </div>
          </Link>
        </div>

        {/* System Status & Quick Action */}
        <div id="status" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* System Status Card */}
          <div className="lg:col-span-2 hairline-border bg-white p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary"></span>
              </div>
              <div>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider mb-1">
                  Central System Status
                </h3>
                <p className="font-mono text-xs text-on-surface-variant">
                  ALL SYSTEMS OPERATIONAL // UPTIME: 99.98%
                </p>
              </div>
            </div>
            <div className="hidden md:block">
              <p className="font-mono text-xs text-on-surface-variant uppercase">
                NODE: TERMINAL_MAIN_CAMPUS_04
              </p>
            </div>
          </div>

          {/* Quick Action Card */}
          <div 
            id="quick-scan"
            className="hairline-border bg-secondary p-6 flex items-center justify-between text-white cursor-pointer hover:bg-primary transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined">qr_code_scanner</span>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider">Quick Scan Utility</span>
            </div>
            <span className="material-symbols-outlined">launch</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container text-on-surface-variant font-mono text-[11px] py-4 px-8 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4 border-t border-outline-variant mt-auto">
        <div className="uppercase">
          © 2026 INSTITUTIONAL ATTENDANCE SYSTEMS. PRECISION GRADE TERMINAL.
        </div>
        <div className="flex gap-6 uppercase">
          <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
          <a className="hover:text-primary transition-colors" href="#">System Status</a>
          <a className="hover:text-primary transition-colors" href="#">Data Export</a>
        </div>
      </footer>
    </div>
  );
}
