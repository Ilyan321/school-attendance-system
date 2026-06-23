"use client";

import { useState } from "react";
import Link from "next/link";

interface Student {
  id: string;
  name: string;
  status: "present" | "absent" | "late";
  initials: string;
}

export default function TeacherDashboard() {
  const [students, setStudents] = useState<Student[]>([
    { id: "2024-001", name: "ANDERSON, JULIAN", status: "present", initials: "JA" },
    { id: "2024-002", name: "BAKER, SARAH", status: "present", initials: "SB" },
    { id: "2024-003", name: "CHEN, WEI", status: "present", initials: "WC" },
    { id: "2024-004", name: "DIAZ, RAMIRO", status: "absent", initials: "RD" },
    { id: "2024-005", name: "EVANS, BROOKE", status: "present", initials: "BE" },
    { id: "2024-006", name: "FITZGERALD, LIAM", status: "present", initials: "LF" },
    { id: "2024-007", name: "GARCIA, ELENA", status: "late", initials: "EG" },
    { id: "2024-008", name: "HASSAN, AMIRA", status: "present", initials: "AH" },
    { id: "2024-009", name: "IRWIN, ROBERT", status: "absent", initials: "RI" },
    { id: "2024-010", name: "JOHNSON, CLARA", status: "present", initials: "CJ" },
    { id: "2024-011", name: "KHAN, ZAYN", status: "late", initials: "ZK" },
    { id: "2024-012", name: "LOPEZ, SOFIA", status: "present", initials: "SL" }
  ]);

  const [activeClass, setActiveClass] = useState("Grade 10 - Mathematics (Room 402)");
  const [syncStatus, setSyncStatus] = useState<"idle" | "syncing" | "synced">("idle");
  const [searchQuery, setSearchQuery] = useState("");

  const updateStatus = (index: number, newStatus: "present" | "absent" | "late") => {
    const updated = [...students];
    updated[index].status = newStatus;
    setStudents(updated);
    if (syncStatus === "synced") {
      setSyncStatus("idle");
    }
  };

  const handleSync = () => {
    setSyncStatus("syncing");
    setTimeout(() => {
      setSyncStatus("synced");
    }, 1200);
  };

  const handleExportCSV = () => {
    const headers = "Student ID,Student Name,Attendance Status\n";
    const rows = students.map(s => `${s.id},"${s.name}",${s.status.toUpperCase()}`).join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `attendance_${activeClass.replace(/[^a-z0-9]/gi, "_").toLowerCase()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Filter students based on search query
  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.id.includes(searchQuery)
  );

  // Computations
  const totalCount = students.length;
  const presentCount = students.filter(s => s.status === "present").length;
  const absentCount = students.filter(s => s.status === "absent").length;
  const lateCount = students.filter(s => s.status === "late").length;

  return (
    <div className="bg-background text-primary font-sans min-h-screen flex flex-col select-none">
      {/* Top Navigation Bar */}
      <header className="bg-white border-b border-outline-variant flex justify-between items-center w-full px-8 md:px-12 h-16 fixed top-0 z-50">
        <div className="flex items-center gap-12">
          <Link href="/" className="font-mono text-lg font-bold text-primary tracking-tighter">
            AttendancePro
          </Link>
          <nav className="hidden md:flex gap-6 h-full items-center">
            <span className="font-mono text-xs font-semibold text-secondary border-b-2 border-secondary pb-1 cursor-pointer">
              Dashboard
            </span>
            <span className="font-mono text-xs font-semibold text-on-surface-variant hover:bg-surface-container-high px-2 py-1 cursor-pointer transition-colors">
              Reports
            </span>
            <span className="font-mono text-xs font-semibold text-on-surface-variant hover:bg-surface-container-high px-2 py-1 cursor-pointer transition-colors">
              Settings
            </span>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative group">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">
              search
            </span>
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search students..."
              className="bg-surface-variant/30 border border-outline-variant py-2 pl-10 pr-4 text-xs focus:outline-none focus:border-primary w-64 transition-all"
            />
          </div>
          <button className="material-symbols-outlined text-on-surface-variant hover:bg-surface-container-high p-2 transition-colors cursor-pointer">
            notifications
          </button>
          <button className="material-symbols-outlined text-on-surface-variant hover:bg-surface-container-high p-2 transition-colors cursor-pointer">
            account_circle
          </button>
        </div>
      </header>

      {/* Side Navigation Bar */}
      <aside className="fixed h-full left-0 w-64 bg-tertiary-container border-r border-outline-variant flex flex-col py-6 z-40 mt-16 text-white">
        <div className="px-6 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-on-tertiary-fixed-variant flex items-center justify-center">
              <span className="material-symbols-outlined text-on-tertiary">
                school
              </span>
            </div>
            <div>
              <p className="font-mono text-xs font-bold leading-none">Main Campus</p>
              <p className="text-[10px] text-on-tertiary-container opacity-70">Teacher Terminal</p>
            </div>
          </div>
          <button className="w-full bg-secondary text-white py-2 font-mono text-xs font-semibold tracking-wider flex items-center justify-center gap-2 hover:brightness-110 transition-all cursor-pointer">
            <span className="material-symbols-outlined text-sm">
              qr_code_scanner
            </span>
            Quick Scan
          </button>
        </div>
        <nav className="flex-1 space-y-1">
          <Link href="/dashboard/admin" className="flex items-center gap-3 px-6 py-3 text-on-tertiary-container opacity-70 hover:bg-on-tertiary-fixed-variant transition-colors">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider">Overview</span>
          </Link>
          <span className="flex items-center gap-3 px-6 py-3 border-l-4 border-secondary text-on-tertiary bg-transparent cursor-pointer">
            <span className="material-symbols-outlined">checklist</span>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider">Attendance</span>
          </span>
          <a className="flex items-center gap-3 px-6 py-3 text-on-tertiary-container opacity-70 hover:bg-on-tertiary-fixed-variant transition-colors" href="#">
            <span className="material-symbols-outlined">group</span>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider">Students</span>
          </a>
          <a className="flex items-center gap-3 px-6 py-3 text-on-tertiary-container opacity-70 hover:bg-on-tertiary-fixed-variant transition-colors" href="#">
            <span className="material-symbols-outlined">badge</span>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider">Staff</span>
          </a>
          <a className="flex items-center gap-3 px-6 py-3 text-on-tertiary-container opacity-70 hover:bg-on-tertiary-fixed-variant transition-colors" href="#">
            <span className="material-symbols-outlined">calendar_month</span>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider">Schedule</span>
          </a>
        </nav>
        <div className="mt-auto px-6 space-y-1">
          <a className="flex items-center gap-3 py-2 text-on-tertiary-container opacity-70 hover:text-on-tertiary transition-colors" href="#">
            <span className="material-symbols-outlined text-sm">help</span>
            <span className="font-mono text-[10px] uppercase">Support</span>
          </a>
          <Link className="flex items-center gap-3 py-2 text-on-tertiary-container opacity-70 hover:text-error transition-colors" href="/auth?role=teacher">
            <span className="material-symbols-outlined text-sm">logout</span>
            <span className="font-mono text-[10px] uppercase">Logout</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="pl-64 pt-16 pb-24 min-h-screen">
        {/* Local Header / Controls */}
        <div className="bg-white border-b border-outline-variant px-12 py-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <p className="font-mono text-xs text-on-surface-variant mb-1 uppercase tracking-wider">
              SESSION CONTROL
            </p>
            <h1 className="font-mono text-2xl font-bold text-primary uppercase tracking-tight">
              Daily Attendance Log
            </h1>
          </div>
          <div className="flex flex-wrap gap-4 items-end">
            <div className="flex flex-col gap-1">
              <label className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider">
                CURRENT DATE
              </label>
              <div className="hairline-border bg-white px-4 py-2 flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">calendar_today</span>
                <span className="font-mono text-xs font-bold">OCT 24, 2026</span>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider">
                ACTIVE CLASS
              </label>
              <select 
                value={activeClass}
                onChange={(e) => setActiveClass(e.target.value)}
                className="hairline-border bg-white px-4 py-2 text-xs font-mono border-0 focus:ring-1 focus:ring-primary pr-10 cursor-pointer"
              >
                <option>Grade 10 - Mathematics (Room 402)</option>
                <option>Grade 10 - Physics (Lab 1)</option>
                <option>Grade 11 - Calculus (Room 105)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Attendance Table */}
        <div className="px-12 py-8">
          <div className="bg-white border border-outline-variant">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-surface border-b border-outline-variant">
                  <th className="p-4 text-left font-mono text-xs font-bold text-on-surface-variant border-r border-outline-variant w-20">PHOTO</th>
                  <th className="p-4 text-left font-mono text-xs font-bold text-on-surface-variant border-r border-outline-variant w-36">STUDENT ID</th>
                  <th className="p-4 text-left font-mono text-xs font-bold text-on-surface-variant border-r border-outline-variant">FULL NAME</th>
                  <th className="p-4 text-center font-mono text-xs font-bold text-on-surface-variant">ATTENDANCE STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {filteredStudents.length > 0 ? (
                  filteredStudents.map((student, index) => {
                    // Find actual index in state array to update correct student
                    const actualIndex = students.findIndex(s => s.id === student.id);
                    return (
                      <tr key={student.id} className="hover:bg-surface-container-low transition-colors group">
                        <td className="p-3 border-r border-outline-variant text-center">
                          <div className="w-10 h-10 mx-auto bg-surface-variant flex items-center justify-center text-xs font-mono font-bold text-on-surface-variant transition-all select-none">
                            {student.initials}
                          </div>
                        </td>
                        <td className="p-4 border-r border-outline-variant">
                          <span className="font-mono text-xs font-medium text-secondary">{student.id}</span>
                        </td>
                        <td className="p-4 border-r border-outline-variant">
                          <span className="text-sm font-semibold tracking-tight text-primary">{student.name}</span>
                        </td>
                        <td className="p-4">
                          <div className="flex justify-center items-center gap-0">
                            {/* Present Toggle */}
                            <button
                              type="button"
                              onClick={() => updateStatus(actualIndex, "present")}
                              className={`px-6 py-2 border font-mono text-xs font-semibold transition-all select-none cursor-pointer ${
                                student.status === "present"
                                  ? "bg-secondary text-white border-secondary"
                                  : "bg-white text-primary border-primary hover:bg-surface-container"
                              }`}
                            >
                              PRESENT
                            </button>
                            {/* Absent Toggle */}
                            <button
                              type="button"
                              onClick={() => updateStatus(actualIndex, "absent")}
                              className={`px-6 py-2 border-y border-r font-mono text-xs font-semibold transition-all select-none cursor-pointer ${
                                student.status === "absent"
                                  ? "bg-primary text-white border-primary"
                                  : "bg-white text-primary border-primary hover:bg-surface-container"
                              }`}
                            >
                              ABSENT
                            </button>
                            {/* Late Toggle */}
                            <button
                              type="button"
                              onClick={() => updateStatus(actualIndex, "late")}
                              className={`px-6 py-2 border-y border-r font-mono text-xs font-semibold transition-all select-none cursor-pointer ${
                                student.status === "late"
                                  ? "bg-secondary text-white border-secondary"
                                  : "bg-white text-primary border-primary hover:bg-surface-container"
                              }`}
                            >
                              LATE
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={4} className="p-8 text-center font-mono text-xs text-on-surface-variant uppercase">
                      No student records found matching the query.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Data Integrity Footer Check */}
          <div className="mt-8 p-6 bg-surface-container-low border border-dashed border-outline flex flex-col items-center gap-3">
            <span className="material-symbols-outlined text-4xl text-on-surface-variant opacity-30">
              inventory_2
            </span>
            <p className="text-xs text-on-surface-variant max-w-lg text-center leading-relaxed font-medium">
              Data Integrity Check: All student status changes are logged with timestamp and geolocation to ensure compliance with institutional reporting standards.
            </p>
          </div>
        </div>
      </main>

      {/* Bottom Action Bar */}
      <footer className="fixed bottom-0 left-64 right-0 bg-white border-t border-outline-variant flex justify-between items-center px-12 h-20 z-50">
        <div className="flex items-center gap-8">
          <div className="flex flex-col">
            <span className="font-mono text-[10px] text-on-surface-variant uppercase">TOTAL STUDENTS</span>
            <span className="font-mono text-xl font-bold text-primary leading-tight">{totalCount}</span>
          </div>
          <div className="h-8 w-px bg-outline-variant"></div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 bg-secondary"></div>
              <span className="font-mono text-[10px] uppercase font-semibold">{presentCount} PRESENT</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 border border-primary bg-white"></div>
              <span className="font-mono text-[10px] uppercase font-semibold">{absentCount} ABSENT</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 bg-primary"></div>
              <span className="font-mono text-[10px] uppercase font-semibold">{lateCount} LATE</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={handleExportCSV}
            className="px-6 py-3 border border-outline-variant font-mono text-xs font-semibold tracking-wider hover:bg-primary hover:text-white transition-all cursor-pointer"
          >
            EXPORT CSV
          </button>
          <button 
            onClick={handleSync}
            disabled={syncStatus === "syncing"}
            className={`px-10 py-3 text-white font-mono text-xs font-semibold tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
              syncStatus === "synced"
                ? "bg-primary"
                : "bg-secondary hover:brightness-110"
            }`}
          >
            {syncStatus === "syncing" ? (
              <>
                <span className="material-symbols-outlined text-sm animate-spin">sync</span>
                SYNCING...
              </>
            ) : syncStatus === "synced" ? (
              <>
                <span className="material-symbols-outlined text-sm">check_circle</span>
                SUBMITTED
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-sm">cloud_upload</span>
                SUBMIT TO DATABASE
              </>
            )}
          </button>
        </div>
      </footer>

      {/* Global Status Overlay */}
      <div className="fixed bottom-0 left-64 right-0 flex justify-between items-center px-12 py-1 bg-surface-container-high/50 text-[9px] font-mono z-[60] pointer-events-none">
        <span className="text-on-surface-variant/50">© 2026 Institutional Attendance Systems. Precision Grade Terminal.</span>
        <div className="flex gap-4 uppercase text-on-surface-variant/50">
          <span>System Status: Online</span>
          <span>Latency: 14ms</span>
        </div>
      </div>
    </div>
  );
}
