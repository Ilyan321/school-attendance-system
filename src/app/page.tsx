"use client";

import Link from "next/link";

export default function PortalRouter() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-background text-primary">
      {/* Top Navigation Bar */}
      <nav className="bg-white border-b border-outline-variant flex justify-between items-center w-full px-8 md:px-12 h-16 sticky top-0 z-40">
        <div className="font-mono text-base font-bold tracking-tight flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
            security
          </span>
          AttendancePro
        </div>
        <div className="hidden md:flex items-center gap-6">
          <span className="text-secondary border-b-2 border-secondary pb-1 font-mono text-xs font-semibold tracking-wider">
            PORTAL ROUTER
          </span>
          <a className="text-on-surface-variant hover:text-primary transition-colors font-mono text-xs" href="#status">
            STATUS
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
      <main className="flex-grow container mx-auto px-6 md:px-12 py-16 max-w-6xl flex flex-col justify-center">
        {/* Hero Section */}
        <div className="mb-12 max-w-xl">
          <h1 className="font-mono text-2xl font-bold tracking-tight mb-3 uppercase">
            System Entry Portal
          </h1>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Access authorized administrative control dashboards and attendance logs. Select the appropriate gateway below to authenticate.
          </p>
        </div>

        {/* Portal Router Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {/* Admin Portal Card */}
          <Link
            href="/auth?role=admin"
            className="hairline-border bg-white p-8 transition-all duration-200 group flex flex-col justify-between min-h-[300px] hover:bg-primary hover:text-white hover:border-primary"
          >
            <div>
              <span 
                className="material-symbols-outlined text-secondary text-4xl mb-6 transition-colors group-hover:text-white" 
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                admin_panel_settings
              </span>
              <h2 className="font-mono text-lg font-bold uppercase tracking-tight mb-2">
                Administrator Gateway
              </h2>
              <p className="text-xs opacity-80 max-w-sm leading-relaxed">
                Management portal for department heads. Oversee class logs, institutional reporting, user privileges, and system configurations.
              </p>
            </div>
            <div className="flex items-center justify-between mt-8">
              <span className="font-mono text-[10px] tracking-widest uppercase opacity-60">
                PROT-01A // ADMIN
              </span>
              <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">
                arrow_forward
              </span>
            </div>
          </Link>

          {/* Teacher Portal Card */}
          <Link
            href="/auth?role=teacher"
            className="hairline-border bg-white p-8 transition-all duration-200 group flex flex-col justify-between min-h-[300px] hover:bg-primary hover:text-white hover:border-primary"
          >
            <div>
              <span 
                className="material-symbols-outlined text-secondary text-4xl mb-6 transition-colors group-hover:text-white" 
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                person_book
              </span>
              <h2 className="font-mono text-lg font-bold uppercase tracking-tight mb-2">
                Instructor Gateway
              </h2>
              <p className="text-xs opacity-80 max-w-sm leading-relaxed">
                Attendance dashboard for faculty members. Track daily course logs, class check-ins, and export period logs.
              </p>
            </div>
            <div className="flex items-center justify-between mt-8">
              <span className="font-mono text-[10px] tracking-widest uppercase opacity-60">
                PROT-02B // TEACHER
              </span>
              <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">
                arrow_forward
              </span>
            </div>
          </Link>
        </div>

        {/* System Status */}
        <div id="status" className="hairline-border bg-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
            </div>
            <div>
              <h3 className="font-mono text-[10px] font-bold uppercase tracking-wider mb-0.5">
                System Status
              </h3>
              <p className="font-mono text-xs text-on-surface-variant">
                OPERATIONAL // LATENCY: 14ms
              </p>
            </div>
          </div>
          <div className="hidden md:block">
            <p className="font-mono text-xs text-on-surface-variant uppercase">
              NODE: MAIN_CAMPUS_04
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container text-on-surface-variant font-mono text-[10px] py-4 px-8 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4 border-t border-outline-variant mt-auto">
        <div className="uppercase">
          © 2026 AttendancePro. All rights reserved.
        </div>
        <div className="flex gap-6 uppercase">
          <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
          <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
          <a className="hover:text-primary transition-colors" href="#">System Status</a>
        </div>
      </footer>
    </div>
  );
}
