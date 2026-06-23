"use client";

import { useState, useCallback, useMemo, memo } from "react";
import Link from "next/link";

interface Student {
  id: string;
  name: string;
  status: "present" | "absent" | "late";
  initials: string;
}

// Memoized Student Row for rendering optimization
interface StudentRowProps {
  student: Student;
  onStatusChange: (id: string, status: "present" | "absent" | "late") => void;
}

const StudentRow = memo(function StudentRow({ student, onStatusChange }: StudentRowProps) {
  return (
    <tr className="hover:bg-surface-container-low transition-colors group">
      <td className="p-3 border-r border-outline-variant text-center">
        <div className="w-8 h-8 mx-auto bg-surface-variant flex items-center justify-center text-xs font-mono font-bold text-on-surface-variant select-none">
          {student.initials}
        </div>
      </td>
      <td className="p-3 border-r border-outline-variant">
        <span className="font-mono text-xs font-medium text-secondary">{student.id}</span>
      </td>
      <td className="p-3 border-r border-outline-variant">
        <span className="text-xs font-semibold tracking-tight text-primary">{student.name}</span>
      </td>
      <td className="p-3">
        <div className="flex justify-center items-center gap-0">
          <button
            type="button"
            onClick={() => onStatusChange(student.id, "present")}
            className={`px-4 py-1.5 border font-mono text-[10px] font-bold transition-all cursor-pointer ${
              student.status === "present"
                ? "bg-secondary text-white border-secondary"
                : "bg-white text-primary border-primary hover:bg-surface-container"
            }`}
          >
            PRESENT
          </button>
          <button
            type="button"
            onClick={() => onStatusChange(student.id, "absent")}
            className={`px-4 py-1.5 border-y border-r font-mono text-[10px] font-bold transition-all cursor-pointer ${
              student.status === "absent"
                ? "bg-primary text-white border-primary"
                : "bg-white text-primary border-primary hover:bg-surface-container"
            }`}
          >
            ABSENT
          </button>
          <button
            type="button"
            onClick={() => onStatusChange(student.id, "late")}
            className={`px-4 py-1.5 border-y border-r font-mono text-[10px] font-bold transition-all cursor-pointer ${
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
});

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

  const updateStatus = useCallback((id: string, newStatus: "present" | "absent" | "late") => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, status: newStatus } : s));
    setSyncStatus("idle");
  }, []);

  const handleSync = () => {
    setSyncStatus("syncing");
    setTimeout(() => {
      setSyncStatus("synced");
    }, 800);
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

  const filteredStudents = useMemo(() => {
    return students.filter(student =>
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.id.includes(searchQuery)
    );
  }, [students, searchQuery]);

  const totalCount = students.length;
  
  const stats = useMemo(() => {
    let present = 0;
    let absent = 0;
    let late = 0;
    for (let i = 0; i < students.length; i++) {
      if (students[i].status === "present") present++;
      else if (students[i].status === "absent") absent++;
      else if (students[i].status === "late") late++;
    }
    return { present, absent, late };
  }, [students]);

  return (
    <div className="bg-background text-primary font-sans min-h-screen flex flex-col select-none">
      {/* Top Navigation Bar */}
      <header className="bg-white border-b border-outline-variant flex justify-between items-center w-full px-8 md:px-12 h-16 fixed top-0 z-50">
        <div className="flex items-center gap-12">
          <Link href="/" className="font-mono text-base font-bold text-primary tracking-tighter">
            AttendancePro
          </Link>
          <nav className="hidden md:flex gap-6 h-full items-center">
            <span className="font-mono text-xs font-semibold text-secondary border-b-2 border-secondary pb-1 cursor-pointer">
              Dashboard
            </span>
            <span className="font-mono text-xs font-semibold text-on-surface-variant hover:text-primary px-2 py-1 cursor-pointer transition-colors">
              Reports
            </span>
            <span className="font-mono text-xs font-semibold text-on-surface-variant hover:text-primary px-2 py-1 cursor-pointer transition-colors">
              Settings
            </span>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">
              search
            </span>
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search student logs..."
              className="bg-surface-variant/30 border border-outline-variant py-1.5 pl-10 pr-4 text-xs focus:outline-none focus:border-primary w-64 transition-all"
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
            <div className="w-8 h-8 bg-on-tertiary-fixed-variant flex items-center justify-center">
              <span className="material-symbols-outlined text-on-tertiary text-sm">
                school
              </span>
            </div>
            <div>
              <p className="font-mono text-xs font-bold leading-none">Main Campus</p>
              <p className="text-[9px] text-on-tertiary-container opacity-70">Instructor Terminal</p>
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
            <span className="font-mono text-xs uppercase">Support</span>
          </a>
          <Link className="flex items-center gap-3 py-2 text-on-tertiary-container opacity-70 hover:text-error transition-colors" href="/auth?role=teacher">
            <span className="material-symbols-outlined text-sm">logout</span>
            <span className="font-mono text-xs uppercase">Logout</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="pl-64 pt-16 pb-24 min-h-screen">
        {/* Local Header / Controls */}
        <div className="bg-white border-b border-outline-variant px-12 py-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <p className="font-mono text-[10px] text-on-surface-variant mb-1 uppercase tracking-wider font-bold">
              Session Settings
            </p>
            <h1 className="font-mono text-xl font-bold text-primary uppercase tracking-tight">
              Daily Attendance Log
            </h1>
          </div>
          <div className="flex flex-wrap gap-4 items-end">
            <div className="flex flex-col gap-1">
              <label className="font-mono text-[9px] text-on-surface-variant uppercase tracking-wider font-bold">
                Current Date
              </label>
              <div className="hairline-border bg-white px-3 py-1.5 flex items-center gap-2">
                <span className="material-symbols-outlined text-xs">calendar_today</span>
                <span className="font-mono text-xs font-bold text-primary">OCT 24, 2026</span>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label className="font-mono text-[9px] text-on-surface-variant uppercase tracking-wider font-bold">
                Active Class
              </label>
              <select 
                value={activeClass}
                onChange={(e) => setActiveClass(e.target.value)}
                className="hairline-border bg-white px-3 py-1.5 text-xs font-mono border-0 focus:ring-1 focus:ring-primary pr-10 cursor-pointer"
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
                  <th className="p-3 text-left font-mono text-xs font-bold text-on-surface-variant border-r border-outline-variant w-16">AVATAR</th>
                  <th className="p-3 text-left font-mono text-xs font-bold text-on-surface-variant border-r border-outline-variant w-32">STUDENT ID</th>
                  <th className="p-3 text-left font-mono text-xs font-bold text-on-surface-variant border-r border-outline-variant">FULL NAME</th>
                  <th className="p-3 text-center font-mono text-xs font-bold text-on-surface-variant">ATTENDANCE STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {filteredStudents.length > 0 ? (
                  filteredStudents.map((student) => (
                    <StudentRow
                      key={student.id}
                      student={student}
                      onStatusChange={updateStatus}
                    />
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="p-8 text-center font-mono text-xs text-on-surface-variant uppercase">
                      No records match the current filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Bottom Action Bar */}
      <footer className="fixed bottom-0 left-64 right-0 bg-white border-t border-outline-variant flex justify-between items-center px-12 h-20 z-50">
        <div className="flex items-center gap-8">
          <div className="flex flex-col">
            <span className="font-mono text-[9px] text-on-surface-variant uppercase font-bold">Total Roster</span>
            <span className="font-mono text-lg font-bold text-primary leading-tight">{totalCount}</span>
          </div>
          <div className="h-8 w-px bg-outline-variant"></div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-secondary"></div>
              <span className="font-mono text-[10px] uppercase font-bold text-secondary">{stats.present} PRESENT</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 border border-primary bg-white"></div>
              <span className="font-mono text-[10px] uppercase font-bold text-primary">{stats.absent} ABSENT</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary"></div>
              <span className="font-mono text-[10px] uppercase font-bold text-primary">{stats.late} LATE</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={handleExportCSV}
            className="px-4 py-2 border border-outline-variant font-mono text-xs font-semibold tracking-wider hover:bg-primary hover:text-white transition-all cursor-pointer"
          >
            EXPORT LOG
          </button>
          <button 
            onClick={handleSync}
            disabled={syncStatus === "syncing"}
            className={`px-6 py-2 text-white font-mono text-xs font-semibold tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
              syncStatus === "synced"
                ? "bg-primary"
                : "bg-secondary hover:brightness-110"
            }`}
          >
            {syncStatus === "syncing" ? (
              <>
                <span className="material-symbols-outlined text-sm animate-spin">sync</span>
                SYNCING
              </>
            ) : syncStatus === "synced" ? (
              <>
                <span className="material-symbols-outlined text-sm">check_circle</span>
                SYNCED TO DATABASE
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-sm">cloud_upload</span>
                SYNC DATABASE
              </>
            )}
          </button>
        </div>
      </footer>
    </div>
  );
}
