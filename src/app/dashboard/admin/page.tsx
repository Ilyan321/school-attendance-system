"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface ClassRecord {
  id: string;
  name: string;
  instructor: string;
  status: "present" | "absent" | "late";
  current: number;
  max: number;
}

export default function AdminDashboard() {
  const [classes, setClasses] = useState<ClassRecord[]>([
    { id: "CS-101-A", name: "Advanced Calculus II", instructor: "Dr. Aris Thorne", status: "present", current: 32, max: 32 },
    { id: "BIO-402", name: "Molecular Genetics", instructor: "Prof. Elena Vance", status: "absent", current: 28, max: 30 },
    { id: "HIS-210", name: "Global Diplomacy", instructor: "Marcus Aurelian", status: "late", current: 45, max: 45 }
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRowId, setSelectedRowId] = useState<string | null>(null);
  const [revalidationStatus, setRevalidationStatus] = useState<"idle" | "running" | "completed">("idle");
  const [currentDateStr, setCurrentDateStr] = useState("October 24, 2026");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newClassId, setNewClassId] = useState("");
  const [newClassName, setNewClassName] = useState("");
  const [newInstructor, setNewInstructor] = useState("");
  const [newStatus, setNewStatus] = useState<"present" | "absent" | "late">("present");
  const [newCurrent, setNewCurrent] = useState(30);
  const [newMax, setNewMax] = useState(30);

  useEffect(() => {
    const options: Intl.DateTimeFormatOptions = { year: "numeric", month: "long", day: "numeric" };
    setCurrentDateStr(new Date().toLocaleDateString("en-US", options));
  }, []);

  const handleRunRevalidation = () => {
    setRevalidationStatus("running");
    setTimeout(() => {
      setRevalidationStatus("completed");
    }, 1500);
  };

  const handleAddClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClassId || !newClassName || !newInstructor) return;

    const newRecord: ClassRecord = {
      id: newClassId.toUpperCase(),
      name: newClassName,
      instructor: newInstructor,
      status: newStatus,
      current: Number(newCurrent),
      max: Number(newMax)
    };

    setClasses([...classes, newRecord]);
    setIsModalOpen(false);

    // Reset Form
    setNewClassId("");
    setNewClassName("");
    setNewInstructor("");
    setNewStatus("present");
    setNewCurrent(30);
    setNewMax(30);
  };

  const handleExportCSV = () => {
    const headers = "Class ID,Course Name,Instructor,Status,Enrolled/Max\n";
    const rows = classes.map(c => `${c.id},"${c.name}","${c.instructor}",${c.status.toUpperCase()},${c.current}/${c.max}`).join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `class_enrollments_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredClasses = classes.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.instructor.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-background text-primary font-sans min-h-screen flex flex-col select-none relative overflow-x-hidden">
      {/* Sidebar Navigation Shell */}
      <aside className="fixed h-full left-0 w-64 bg-tertiary-container border-r border-outline-variant flex flex-col py-6 z-50 text-white">
        <div className="px-6 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-on-tertiary flex items-center justify-center">
              <span className="material-symbols-outlined text-tertiary-container" style={{ fontVariationSettings: "'FILL' 1" }}>
                terminal
              </span>
            </div>
            <div>
              <h1 className="font-mono text-sm font-bold leading-none">Main Campus</h1>
              <p className="font-mono text-[9px] text-on-tertiary-container opacity-70 uppercase tracking-wider">
                Admin Terminal
              </p>
            </div>
          </div>
        </div>
        <nav className="flex-grow flex flex-col gap-1">
          {/* Active Tab: Overview */}
          <span className="flex items-center gap-3 px-6 py-3 border-l-4 border-secondary text-on-tertiary bg-transparent cursor-pointer">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider">Overview</span>
          </span>
          <Link href="/dashboard/teacher" className="flex items-center gap-3 px-6 py-3 text-on-tertiary-container opacity-70 hover:bg-on-tertiary-fixed-variant hover:opacity-100 transition-all duration-200">
            <span className="material-symbols-outlined">checklist</span>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider">Attendance</span>
          </Link>
          <a className="flex items-center gap-3 px-6 py-3 text-on-tertiary-container opacity-70 hover:bg-on-tertiary-fixed-variant hover:opacity-100 transition-all duration-200" href="#">
            <span className="material-symbols-outlined">group</span>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider">Students</span>
          </a>
          <a className="flex items-center gap-3 px-6 py-3 text-on-tertiary-container opacity-70 hover:bg-on-tertiary-fixed-variant hover:opacity-100 transition-all duration-200" href="#">
            <span className="material-symbols-outlined">badge</span>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider">Staff</span>
          </a>
          <a className="flex items-center gap-3 px-6 py-3 text-on-tertiary-container opacity-70 hover:bg-on-tertiary-fixed-variant hover:opacity-100 transition-all duration-200" href="#">
            <span className="material-symbols-outlined">calendar_month</span>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider">Schedule</span>
          </a>
        </nav>
        <div className="px-6 mt-auto pt-6 border-t border-on-tertiary-fixed-variant/30 flex flex-col gap-2">
          <button className="bg-secondary w-full py-2 font-mono text-xs font-semibold text-on-secondary flex items-center justify-center gap-2 hover:bg-primary transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-[18px]">qr_code_scanner</span>
            Quick Scan
          </button>
          <a className="flex items-center gap-3 px-4 py-2 text-on-tertiary-container opacity-70 hover:text-on-tertiary transition-colors" href="#">
            <span className="material-symbols-outlined text-sm">help</span>
            <span className="font-mono text-xs uppercase">Support</span>
          </a>
          <Link className="flex items-center gap-3 px-4 py-2 text-on-tertiary-container opacity-70 hover:text-error transition-colors" href="/auth?role=admin">
            <span className="material-symbols-outlined text-sm">logout</span>
            <span className="font-mono text-xs uppercase">Logout</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Canvas */}
      <main className="ml-64 min-h-screen flex flex-col pb-16">
        {/* Top Navigation Bar */}
        <header className="bg-white border-b border-outline-variant flex justify-between items-center w-full px-12 h-16 sticky top-0 z-40">
          <div className="flex items-center gap-8">
            <Link href="/" className="font-mono text-lg font-bold text-primary tracking-tighter">
              AttendancePro
            </Link>
            <nav className="hidden md:flex gap-6">
              <span className="text-secondary border-b-2 border-secondary pb-1 font-mono text-xs font-semibold tracking-wider cursor-pointer">
                Dashboard
              </span>
              <span className="text-on-surface-variant font-mono text-xs font-semibold hover:bg-surface-container-high transition-colors px-2 cursor-pointer py-1">
                Reports
              </span>
              <span className="text-on-surface-variant font-mono text-xs font-semibold hover:bg-surface-container-high transition-colors px-2 cursor-pointer py-1">
                Settings
              </span>
            </nav>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative hidden lg:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                search
              </span>
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="SEARCH RECORDS..."
                className="bg-surface border border-outline-variant pl-10 pr-4 py-2 font-mono text-xs focus:ring-0 focus:border-secondary w-64 uppercase"
              />
            </div>
            <div className="flex items-center gap-4">
              <button className="w-10 h-10 flex items-center justify-center hover:bg-surface-container-high transition-colors cursor-pointer">
                <span className="material-symbols-outlined">notifications</span>
              </button>
              <button className="w-10 h-10 flex items-center justify-center hover:bg-surface-container-high transition-colors cursor-pointer">
                <span className="material-symbols-outlined">account_circle</span>
              </button>
            </div>
          </div>
        </header>

        {/* Section Wrapper */}
        <section className="p-12 flex-grow space-y-8">
          {/* Page Heading & Date */}
          <div className="flex justify-between items-end border-b border-outline-variant pb-6">
            <div>
              <p className="font-mono text-xs text-on-surface-variant mb-1 uppercase font-semibold">
                SYSTEM STATUS: OPERATIONAL
              </p>
              <h2 className="font-mono text-3xl font-extrabold text-primary leading-tight uppercase">
                Admin Dashboard
              </h2>
            </div>
            <div className="text-right">
              <p className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider">
                UTC-05:00 / EASTERN
              </p>
              <p className="font-mono text-lg font-bold text-primary">
                {currentDateStr}
              </p>
            </div>
          </div>

          {/* Top Metrics 3-Column Layout */}
          <div className="hairline-grid grid-cols-1 md:grid-cols-3">
            {/* Metric 1 */}
            <div className="p-6 flex flex-col justify-between min-h-[140px] hairline-grid-child">
              <div className="flex justify-between items-start">
                <span className="font-mono text-xs font-semibold text-on-surface-variant uppercase">
                  TODAY'S ATTENDANCE
                </span>
                <span className="material-symbols-outlined text-secondary">trending_up</span>
              </div>
              <div className="mt-4">
                <div className="font-mono text-3xl font-extrabold text-primary">98.4%</div>
                <div className="h-1 w-full bg-surface-container mt-2">
                  <div className="h-full bg-secondary" style={{ width: "98.4%" }}></div>
                </div>
              </div>
            </div>

            {/* Metric 2 */}
            <div className="p-6 flex flex-col justify-between min-h-[140px] hairline-grid-child">
              <div className="flex justify-between items-start">
                <span className="font-mono text-xs font-semibold text-on-surface-variant uppercase">
                  TOTAL ABSENCES
                </span>
                <span className="material-symbols-outlined text-error">person_off</span>
              </div>
              <div className="mt-4">
                <div className="font-mono text-3xl font-extrabold text-primary">12</div>
                <p className="font-mono text-[10px] text-on-surface-variant mt-2 uppercase font-semibold">
                  -4% FROM YESTERDAY
                </p>
              </div>
            </div>

            {/* Metric 3 */}
            <div className="p-6 flex flex-col justify-between min-h-[140px] hairline-grid-child">
              <div className="flex justify-between items-start">
                <span className="font-mono text-xs font-semibold text-on-surface-variant uppercase">
                  FLAGGED TRUANCY
                </span>
                <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
                  flag
                </span>
              </div>
              <div className="mt-4">
                <div className="font-mono text-3xl font-extrabold text-secondary">2</div>
                <p className="font-mono text-[10px] text-on-surface-variant mt-2 uppercase font-semibold">
                  REQUIRES IMMEDIATE ACTION
                </p>
              </div>
            </div>
          </div>

          {/* Active Classes Enrollments List */}
          <div className="bg-white border border-outline-variant">
            {/* Table Header Actions */}
            <div className="flex justify-between items-center p-6 border-b border-outline-variant">
              <h3 className="font-mono text-md font-bold uppercase tracking-tight text-primary">
                Active Class Enrollments
              </h3>
              <div className="flex gap-3">
                <button 
                  onClick={handleExportCSV}
                  className="px-4 py-2 border border-outline-variant flex items-center gap-2 font-mono text-xs font-semibold hover:bg-primary hover:text-white transition-all cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">download</span>
                  EXPORT CSV
                </button>
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="px-4 py-2 bg-primary text-white flex items-center gap-2 font-mono text-xs font-semibold hover:bg-secondary transition-all cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">add</span>
                  ADD CLASS
                </button>
              </div>
            </div>

            {/* Table View */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface border-b border-outline-variant">
                    <th className="p-4 font-mono text-xs font-bold text-on-surface-variant border-r border-outline-variant">CLASS ID</th>
                    <th className="p-4 font-mono text-xs font-bold text-on-surface-variant border-r border-outline-variant">COURSE NAME</th>
                    <th className="p-4 font-mono text-xs font-bold text-on-surface-variant border-r border-outline-variant">INSTRUCTOR</th>
                    <th className="p-4 font-mono text-xs font-bold text-on-surface-variant border-r border-outline-variant">STATUS</th>
                    <th className="p-4 font-mono text-xs font-bold text-on-surface-variant border-r border-outline-variant">ENROLLED</th>
                    <th className="p-4 font-mono text-xs font-bold text-on-surface-variant">ACTIONS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant font-mono text-xs">
                  {filteredClasses.length > 0 ? (
                    filteredClasses.map((item) => (
                      <tr 
                        key={item.id}
                        onClick={() => setSelectedRowId(item.id)}
                        className={`transition-colors cursor-pointer ${
                          selectedRowId === item.id 
                            ? "bg-surface-container-high font-semibold" 
                            : "hover:bg-surface"
                        }`}
                      >
                        <td className="p-4 border-r border-outline-variant font-bold">{item.id}</td>
                        <td className="p-4 border-r border-outline-variant font-sans text-sm font-medium">{item.name}</td>
                        <td className="p-4 border-r border-outline-variant font-sans text-sm">{item.instructor}</td>
                        <td className="p-4 border-r border-outline-variant uppercase">
                          <span className={`border px-2 py-0.5 font-bold ${
                            item.status === "present"
                              ? "border-primary text-primary"
                              : item.status === "absent"
                              ? "bg-primary text-white border-primary"
                              : "bg-secondary text-white border-secondary"
                          }`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="p-4 border-r border-outline-variant">{item.current} / {item.max}</td>
                        <td className="p-4">
                          <div className="flex gap-3">
                            <button className="text-on-surface-variant hover:text-secondary cursor-pointer">
                              <span className="material-symbols-outlined text-base">visibility</span>
                            </button>
                            <button className="text-on-surface-variant hover:text-secondary cursor-pointer">
                              <span className="material-symbols-outlined text-base">edit</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-on-surface-variant font-mono text-xs uppercase">
                        No active classes match the current search filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Visual Insight Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Sparkline chart section */}
            <div className="md:col-span-2 border border-outline-variant bg-white relative overflow-hidden flex flex-col justify-between min-h-[300px]">
              <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#0047FF_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>
              <div className="relative p-6 flex flex-col h-full justify-between">
                <div className="flex justify-between items-start mb-6">
                  <h4 className="font-mono text-xs font-bold text-primary uppercase tracking-wider">
                    ATTENDANCE TRENDS (7 DAYS)
                  </h4>
                  <span className="material-symbols-outlined">analytics</span>
                </div>
                <div className="flex items-end gap-2 h-40 mt-auto">
                  <div className="flex-grow bg-surface-container border-t-2 border-secondary relative group" style={{ height: "80%" }}>
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 bg-primary text-white text-[9px] px-1 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity font-mono">80%</div>
                  </div>
                  <div className="flex-grow bg-surface-container border-t-2 border-secondary relative group" style={{ height: "85%" }}>
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 bg-primary text-white text-[9px] px-1 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity font-mono">85%</div>
                  </div>
                  <div className="flex-grow bg-surface-container border-t-2 border-secondary relative group" style={{ height: "75%" }}>
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 bg-primary text-white text-[9px] px-1 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity font-mono">75%</div>
                  </div>
                  <div className="flex-grow bg-surface-container border-t-2 border-secondary relative group" style={{ height: "90%" }}>
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 bg-primary text-white text-[9px] px-1 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity font-mono">90%</div>
                  </div>
                  <div className="flex-grow bg-surface-container border-t-2 border-secondary relative group" style={{ height: "95%" }}>
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 bg-primary text-white text-[9px] px-1 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity font-mono">95%</div>
                  </div>
                  <div className="flex-grow bg-surface-container border-t-2 border-secondary relative group" style={{ height: "88%" }}>
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 bg-primary text-white text-[9px] px-1 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity font-mono">88%</div>
                  </div>
                  <div className="flex-grow bg-primary border-t-2 border-secondary relative group" style={{ height: "98.4%" }}>
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 bg-secondary text-white text-[9px] px-1 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity font-mono">98.4%</div>
                  </div>
                </div>
                <div className="flex justify-between mt-4 font-mono text-[9px] text-on-surface-variant uppercase font-semibold">
                  <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Today</span>
                </div>
              </div>
            </div>

            {/* Re-validation section */}
            <div className="border border-outline-variant bg-tertiary-container text-on-tertiary p-6 flex flex-col justify-center items-center text-center min-h-[300px]">
              <span 
                className="material-symbols-outlined text-[48px] mb-6 text-white" 
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                security
              </span>
              <h4 className="font-mono text-sm font-bold uppercase mb-2">Terminal Security</h4>
              <p className="text-xs opacity-75 mb-6 leading-relaxed max-w-[200px]">
                Last integrity scan completed at 04:00 UTC. All nodes active.
              </p>
              <button 
                onClick={handleRunRevalidation}
                disabled={revalidationStatus === "running"}
                className="w-full border border-white py-2 font-mono text-xs font-semibold uppercase hover:bg-white hover:text-tertiary-container transition-all cursor-pointer disabled:opacity-80"
              >
                {revalidationStatus === "running" ? (
                  <span className="flex items-center justify-center gap-2">
                    Validating...
                    <span className="material-symbols-outlined text-xs animate-spin">sync</span>
                  </span>
                ) : revalidationStatus === "completed" ? (
                  "Integrity Secured"
                ) : (
                  "Run Re-Validation"
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-auto flex justify-between items-center px-12 py-4 bg-surface-container border-t border-outline-variant font-mono text-[10px] text-on-surface-variant">
          <span className="uppercase">© 2026 Institutional Attendance Systems. Precision Grade Terminal.</span>
          <div className="flex gap-6 uppercase">
            <a className="hover:text-primary transition-opacity duration-150" href="#">Privacy Policy</a>
            <a className="hover:text-primary transition-opacity duration-150" href="#">System Status</a>
            <a className="hover:text-primary transition-opacity duration-150" href="#">Data Export</a>
          </div>
        </footer>
      </main>

      {/* Add Class Minimalist Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-primary/20 backdrop-blur-[1px] flex items-center justify-center z-[100] p-4 animate-fade-in">
          <div className="bg-white border border-primary w-full max-w-md p-8 relative">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-on-surface-variant hover:text-primary cursor-pointer"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <h3 className="font-mono text-sm font-bold uppercase tracking-wider mb-6 pb-2 border-b border-outline-variant">
              Register New Course Class
            </h3>
            <form onSubmit={handleAddClass} className="space-y-4">
              <div className="space-y-1">
                <label className="font-mono text-[10px] uppercase font-bold text-primary block">Class ID</label>
                <input 
                  type="text" 
                  value={newClassId}
                  onChange={(e) => setNewClassId(e.target.value)}
                  placeholder="E.G. PHY-201-B" 
                  required
                  className="w-full px-3 py-2 border border-outline-variant text-xs focus:outline-none focus:border-secondary font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="font-mono text-[10px] uppercase font-bold text-primary block">Course Name</label>
                <input 
                  type="text" 
                  value={newClassName}
                  onChange={(e) => setNewClassName(e.target.value)}
                  placeholder="E.G. Quantum Physics Introduction" 
                  required
                  className="w-full px-3 py-2 border border-outline-variant text-xs focus:outline-none focus:border-secondary font-sans"
                />
              </div>
              <div className="space-y-1">
                <label className="font-mono text-[10px] uppercase font-bold text-primary block">Instructor Name</label>
                <input 
                  type="text" 
                  value={newInstructor}
                  onChange={(e) => setNewInstructor(e.target.value)}
                  placeholder="E.G. Dr. Julian Brand" 
                  required
                  className="w-full px-3 py-2 border border-outline-variant text-xs focus:outline-none focus:border-secondary font-sans"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-mono text-[10px] uppercase font-bold text-primary block">Status</label>
                  <select 
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as "present" | "absent" | "late")}
                    className="w-full px-3 py-2 border border-outline-variant text-xs focus:outline-none focus:border-secondary font-mono cursor-pointer"
                  >
                    <option value="present">PRESENT</option>
                    <option value="absent">ABSENT</option>
                    <option value="late">LATE</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-[10px] uppercase font-bold text-primary block">Enrolled Size</label>
                  <div className="flex gap-2 items-center">
                    <input 
                      type="number" 
                      value={newCurrent}
                      onChange={(e) => setNewCurrent(Number(e.target.value))}
                      className="w-full px-3 py-2 border border-outline-variant text-xs focus:outline-none focus:border-secondary font-mono"
                    />
                    <span className="font-mono text-xs">/</span>
                    <input 
                      type="number" 
                      value={newMax}
                      onChange={(e) => setNewMax(Number(e.target.value))}
                      className="w-full px-3 py-2 border border-outline-variant text-xs focus:outline-none focus:border-secondary font-mono"
                    />
                  </div>
                </div>
              </div>
              <button 
                type="submit"
                className="w-full py-3 bg-secondary text-white font-mono text-xs font-semibold uppercase hover:bg-primary transition-all cursor-pointer mt-4"
              >
                SUBMIT CLASS DETAILS
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
