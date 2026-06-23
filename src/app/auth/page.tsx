"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";

function AuthForm() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [role, setRole] = useState("teacher");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [focusedInput, setFocusedInput] = useState<string | null>(null);

  useEffect(() => {
    const roleParam = searchParams.get("role");
    if (roleParam === "admin" || roleParam === "teacher") {
      setRole(roleParam);
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate authenticating loading state for 1.2s before redirecting
    setTimeout(() => {
      setIsLoading(false);
      if (role === "admin") {
        router.push("/dashboard/admin");
      } else {
        router.push("/dashboard/teacher");
      }
    }, 1200);
  };

  return (
    <div className="bg-white border border-primary p-8 shadow-none w-full max-w-md mx-4 relative z-10">
      {/* Brand Anchor */}
      <div className="mb-8 text-center">
        <h1 className="font-mono text-xl font-bold uppercase tracking-tighter mb-2">
          Terminal Access
        </h1>
        <p className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider">
          Institutional Authentication Protocol v2.4
        </p>
      </div>

      <form className="space-y-6" onSubmit={handleSubmit}>
        {/* Role Select */}
        <div className="space-y-1">
          <label 
            className="font-mono text-xs font-semibold uppercase tracking-wider block transition-colors"
            style={{ color: focusedInput === "role" ? "#0047FF" : "#1A1A1A" }}
          >
            Select Role
          </label>
          <div className="relative">
            <select 
              value={role} 
              onChange={(e) => setRole(e.target.value)}
              onFocus={() => setFocusedInput("role")}
              onBlur={() => setFocusedInput(null)}
              className="w-full h-12 px-4 bg-white border border-outline-variant text-sm font-medium focus:outline-none focus:border-secondary focus:ring-0 appearance-none cursor-pointer"
            >
              <option value="teacher">TEACHER</option>
              <option value="admin">ADMINISTRATOR</option>
            </select>
            <span className="material-symbols-outlined absolute right-3 top-3 text-on-surface-variant pointer-events-none">
              expand_more
            </span>
          </div>
        </div>

        {/* Email Input */}
        <div className="space-y-1">
          <label 
            className="font-mono text-xs font-semibold uppercase tracking-wider block transition-colors"
            style={{ color: focusedInput === "email" ? "#0047FF" : "#1A1A1A" }}
          >
            Email Identity
          </label>
          <input 
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onFocus={() => setFocusedInput("email")}
            onBlur={() => setFocusedInput(null)}
            placeholder="admin@campus.edu"
            required
            className="w-full h-12 px-4 bg-white border border-outline-variant text-sm focus:outline-none focus:border-secondary focus:ring-0 placeholder:opacity-30"
          />
        </div>

        {/* Password Input */}
        <div className="space-y-1">
          <div className="flex justify-between items-end">
            <label 
              className="font-mono text-xs font-semibold uppercase tracking-wider transition-colors"
              style={{ color: focusedInput === "password" ? "#0047FF" : "#1A1A1A" }}
            >
              Key Phrase
            </label>
            <a className="font-mono text-[10px] text-secondary hover:underline" href="#">
              Forgot Key?
            </a>
          </div>
          <input 
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onFocus={() => setFocusedInput("password")}
            onBlur={() => setFocusedInput(null)}
            placeholder="••••••••"
            required
            className="w-full h-12 px-4 bg-white border border-outline-variant text-sm focus:outline-none focus:border-secondary focus:ring-0 placeholder:opacity-30"
          />
        </div>

        {/* Primary Action */}
        <button 
          type="submit" 
          disabled={isLoading}
          className="w-full h-12 bg-secondary text-on-secondary font-mono text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 transition-all hover:bg-primary active:scale-[0.98] cursor-pointer disabled:opacity-80"
        >
          {isLoading ? (
            <>
              Authenticating...
              <span className="material-symbols-outlined animate-spin text-sm">
                progress_activity
              </span>
            </>
          ) : (
            <>
              Sign In
              <span className="material-symbols-outlined text-[18px]">
                login
              </span>
            </>
          )}
        </button>
      </form>

      {/* Divider */}
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-outline-variant"></span>
        </div>
        <div className="relative flex justify-center text-[10px] font-mono font-semibold tracking-wider">
          <span className="bg-white px-4 text-on-surface-variant">SSO Hooks</span>
        </div>
      </div>

      {/* OAuth Buttons */}
      <div className="grid grid-cols-2 gap-4">
        <button 
          type="button"
          onClick={() => {
            setIsLoading(true);
            setTimeout(() => {
              setIsLoading(false);
              router.push(role === "admin" ? "/dashboard/admin" : "/dashboard/teacher");
            }, 1000);
          }}
          className="h-12 border border-outline-variant flex items-center justify-center gap-2 hover:bg-surface-container transition-colors cursor-pointer"
        >
          <div className="w-5 h-5 flex items-center justify-center">
            <img 
              className="w-full h-full object-contain" 
              alt="Google" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBl4xCfxgBEWWOXJ1kSuvUz1zf6wvxfG8pGxXpJkdf9TQPbLJ-l4cHHEwwfvWoYLT5b6dsCVnNupEuTKIsW2MToKRkE2bbPL4EId4dqhDpzi8ltQz9Vqle9QxnkO5zHznYIzMldJWBNqQMubzUGlGnaW2i2mY_DD6Nu5nu4ER9NvojBWwVszyhSIOxa3PWeoiwnOa91IFMBC9Vt-C5Ej1Wl775I3Bf_KYjrrk5FV15O0vrmaRFl_r2sE3PnyDugQQBdZF7ydZJblLdI"
            />
          </div>
          <span className="font-mono text-[10px] font-semibold tracking-wider">Google</span>
        </button>
        <button 
          type="button"
          onClick={() => {
            setIsLoading(true);
            setTimeout(() => {
              setIsLoading(false);
              router.push(role === "admin" ? "/dashboard/admin" : "/dashboard/teacher");
            }, 1000);
          }}
          className="h-12 border border-outline-variant flex items-center justify-center gap-2 hover:bg-surface-container transition-colors cursor-pointer"
        >
          <div className="w-5 h-5 flex items-center justify-center">
            <img 
              className="w-full h-full object-contain" 
              alt="Microsoft" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhTwZiXeqlXfW-DgdCqLUX7yPzPI500fP0eM3gi5aQ5Dc0BxOfqUapZzZ6UEhqzWiYCusEJx7pfLzkeANZqED2ehPceOKC-A50HyNCeuiJjHl56G878NAuGZCSMb6_YkHSgeuP3R2hHHbwHhXe7YECg1cXGVnQS-amzz1bu73z7BtRKjWkvjr4cbHnhBGZdqtKr4vSf-MYBMHruQoQMgi2yYefTmHaJwnalkpdw-A7bzuwOn7XdMo7KogFQU8jTE7IxqL4hQsl7fCH"
            />
          </div>
          <span className="font-mono text-[10px] font-semibold tracking-wider">Microsoft</span>
        </button>
      </div>

      {/* Privacy/Legal Footnote */}
      <p className="mt-8 text-center font-mono text-[10px] text-on-surface-variant leading-relaxed uppercase">
        ACCESS TO THIS TERMINAL IS MONITORED. <br/>
        UNAUTHORIZED LOGINS ARE LOGGED BY SYSTEM IP.
      </p>
    </div>
  );
}

export default function UnifiedAuth() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-background text-primary select-none">
      {/* Top Navigation */}
      <header className="bg-white flex justify-between items-center w-full px-8 md:px-12 h-16 border-b border-outline-variant fixed top-0 z-50">
        <Link href="/" className="font-mono text-lg font-bold text-primary flex items-center gap-2 tracking-tighter">
          <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
            security
          </span>
          AttendancePro
        </Link>
        <div className="hidden md:flex gap-6 items-center">
          <a className="font-mono text-xs font-semibold tracking-wider text-on-surface-variant hover:bg-surface-container-high px-2 py-1" href="#">
            Help
          </a>
          <a className="font-mono text-xs font-semibold tracking-wider text-on-surface-variant hover:bg-surface-container-high px-2 py-1" href="#">
            Contact
          </a>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-grow flex items-center justify-center pt-16 neo-grid-bg">
        <Suspense fallback={
          <div className="bg-white border border-primary p-8 shadow-none w-full max-w-md mx-4 relative z-10 text-center font-mono text-xs">
            INITIALIZING SECURE SHELL INTERFACE...
          </div>
        }>
          <AuthForm />
        </Suspense>
      </main>

      {/* Visual Element: Background Identity */}
      <div className="fixed top-24 right-24 opacity-[0.03] pointer-events-none select-none hidden lg:block">
        <span className="font-mono text-[240px] font-extrabold leading-none">AP</span>
      </div>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 flex justify-between items-center px-8 md:px-12 py-3 z-40 bg-surface-container border-t border-outline-variant font-mono text-[10px] text-on-surface-variant">
        <div className="uppercase">
          © 2026 Institutional Attendance Systems. Precision Grade Terminal.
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
