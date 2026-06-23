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

  useEffect(() => {
    const roleParam = searchParams.get("role");
    if (roleParam === "admin" || roleParam === "teacher") {
      setRole(roleParam);
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Dynamic routing depending on selected role
    if (role === "admin") {
      router.push("/dashboard/admin");
    } else {
      router.push("/dashboard/teacher");
    }
  };

  return (
    <div className="bg-white border border-outline-variant p-8 w-full max-w-md mx-4 relative z-10">
      <div className="mb-8">
        <h1 className="font-mono text-lg font-bold uppercase tracking-tight mb-1 text-primary">
          Authentication Gateway
        </h1>
        <p className="text-xs text-on-surface-variant">
          Provide your institutional credentials to authenticate.
        </p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        {/* Role Select */}
        <div className="space-y-1">
          <label className="font-mono text-[10px] font-bold uppercase tracking-wider block text-primary">
            Role
          </label>
          <div className="relative">
            <select 
              value={role} 
              onChange={(e) => setRole(e.target.value)}
              className="w-full h-10 px-3 bg-white border border-outline-variant text-xs focus:outline-none focus:border-secondary focus:ring-0 appearance-none cursor-pointer"
            >
              <option value="teacher">INSTRUCTOR / TEACHER</option>
              <option value="admin">ADMINISTRATOR</option>
            </select>
            <span className="material-symbols-outlined absolute right-3 top-2.5 text-on-surface-variant pointer-events-none text-base">
              expand_more
            </span>
          </div>
        </div>

        {/* Email Input */}
        <div className="space-y-1">
          <label className="font-mono text-[10px] font-bold uppercase tracking-wider block text-primary">
            Email Address
          </label>
          <input 
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@institution.edu"
            required
            className="w-full h-10 px-3 bg-white border border-outline-variant text-xs focus:outline-none focus:border-secondary focus:ring-0 placeholder:opacity-30"
          />
        </div>

        {/* Password Input */}
        <div className="space-y-1">
          <div className="flex justify-between items-end">
            <label className="font-mono text-[10px] font-bold uppercase tracking-wider block text-primary">
              Password
            </label>
            <a className="font-mono text-[9px] text-secondary hover:underline" href="#">
              Forgot Password?
            </a>
          </div>
          <input 
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            className="w-full h-10 px-3 bg-white border border-outline-variant text-xs focus:outline-none focus:border-secondary focus:ring-0 placeholder:opacity-30"
          />
        </div>

        {/* Primary Action */}
        <button 
          type="submit" 
          disabled={isLoading}
          className="w-full h-10 bg-secondary text-on-secondary font-mono text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-primary transition-colors cursor-pointer disabled:opacity-85"
        >
          {isLoading ? "Verifying..." : "Sign In"}
        </button>
      </form>

      {/* Divider */}
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-outline-variant"></span>
        </div>
        <div className="relative flex justify-center text-[9px] font-mono font-semibold tracking-wider">
          <span className="bg-white px-3 text-on-surface-variant uppercase">Single Sign-On</span>
        </div>
      </div>

      {/* OAuth Buttons */}
      <div className="grid grid-cols-2 gap-4">
        <button 
          type="button"
          onClick={() => router.push(role === "admin" ? "/dashboard/admin" : "/dashboard/teacher")}
          className="h-10 border border-outline-variant flex items-center justify-center gap-2 hover:bg-surface-container transition-colors cursor-pointer"
        >
          <div className="w-4 h-4 flex items-center justify-center">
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
          onClick={() => router.push(role === "admin" ? "/dashboard/admin" : "/dashboard/teacher")}
          className="h-10 border border-outline-variant flex items-center justify-center gap-2 hover:bg-surface-container transition-colors cursor-pointer"
        >
          <div className="w-4 h-4 flex items-center justify-center">
            <img 
              className="w-full h-full object-contain" 
              alt="Microsoft" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhTwZiXeqlXfW-DgdCqLUX7yPzPI500fP0eM3gi5aQ5Dc0BxOfqUapZzZ6UEhqzWiYCusEJx7pfLzkeANZqED2ehPceOKC-A50HyNCeuiJjHl56G878NAuGZCSMb6_YkHSgeuP3R2hHHbwHhXe7YECg1cXGVnQS-amzz1bu73z7BtRKjWkvjr4cbHnhBGZdqtKr4vSf-MYBMHruQoQMgi2yYefTmHaJwnalkpdw-A7bzuwOn7XdMo7KogFQU8jTE7IxqL4hQsl7fCH"
            />
          </div>
          <span className="font-mono text-[10px] font-semibold tracking-wider">Microsoft</span>
        </button>
      </div>
    </div>
  );
}

export default function UnifiedAuth() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-background text-primary">
      {/* Top Navigation */}
      <header className="bg-white flex justify-between items-center w-full px-8 md:px-12 h-16 border-b border-outline-variant fixed top-0 z-50">
        <Link href="/" className="font-mono text-base font-bold text-primary flex items-center gap-2 tracking-tighter">
          <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
            security
          </span>
          AttendancePro
        </Link>
        <div className="hidden md:flex gap-6 items-center">
          <a className="font-mono text-xs font-semibold tracking-wider text-on-surface-variant hover:text-primary transition-colors" href="#">
            Help
          </a>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-grow flex items-center justify-center pt-16 neo-grid-bg">
        <Suspense fallback={
          <div className="bg-white border border-outline-variant p-8 w-full max-w-md mx-4 relative z-10 text-center font-mono text-xs">
            ESTABLISHING GATEWAY SECURE SESSION...
          </div>
        }>
          <AuthForm />
        </Suspense>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 flex justify-between items-center px-8 md:px-12 py-3 z-40 bg-surface-container border-t border-outline-variant font-mono text-[10px] text-on-surface-variant">
        <div className="uppercase">
          © 2026 AttendancePro. All rights reserved.
        </div>
        <div className="flex gap-6 uppercase">
          <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
          <a className="hover:text-primary transition-colors" href="#">Terms</a>
        </div>
      </footer>
    </div>
  );
}
