# School Attendance System UI Blueprint

## Design System Constraints
- **Theme**: Strict Neo-Minimalism, high contrast.
- **Colors**: Flat Matte Off-White (#F8F9FA), Charcoal (#1A1A1A), Electric Cobalt (#0047FF).
- **Gradients**: STRICTLY ZERO. Flat fills only.

## Screen 1: sign in page
```html
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>AttendancePro | Unified Access</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;600;700;800&amp;family=Inter:wght@400;500;600&amp;family=JetBrains+Mono:wght@400;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-surface-variant": "#444748",
                        "surface-container-low": "#f2f4f8",
                        "on-tertiary-fixed": "#191c1d",
                        "on-primary-fixed": "#1c1b1b",
                        "surface-container": "#eceef2",
                        "surface-variant": "#e0e2e6",
                        "surface-dim": "#d8dade",
                        "inverse-surface": "#2d3134",
                        "primary": "#000000",
                        "secondary-fixed-dim": "#b9c3ff",
                        "primary-fixed-dim": "#c8c6c5",
                        "on-tertiary-fixed-variant": "#454748",
                        "secondary-fixed": "#dde1ff",
                        "surface-container-highest": "#e0e2e6",
                        "outline-variant": "#c4c7c7",
                        "surface-tint": "#5f5e5e",
                        "tertiary-fixed-dim": "#c5c7c8",
                        "surface-container-lowest": "#ffffff",
                        "secondary": "#0035c6",
                        "on-secondary": "#ffffff",
                        "tertiary": "#000000",
                        "surface": "#f7f9fd",
                        "tertiary-container": "#191c1d",
                        "error-container": "#ffdad6",
                        "on-secondary-container": "#d6daff",
                        "on-primary": "#ffffff",
                        "inverse-on-surface": "#eff1f5",
                        "on-primary-container": "#858383",
                        "on-tertiary": "#ffffff",
                        "tertiary-fixed": "#e1e3e4",
                        "primary-fixed": "#e5e2e1",
                        "primary-container": "#1c1b1b",
                        "on-secondary-fixed-variant": "#0033c0",
                        "on-surface": "#191c1f",
                        "error": "#ba1a1a",
                        "on-primary-fixed-variant": "#474746",
                        "surface-bright": "#f7f9fd",
                        "on-tertiary-container": "#828485",
                        "inverse-primary": "#c8c6c5",
                        "background": "#f7f9fd",
                        "surface-container-high": "#e6e8ec",
                        "on-error": "#ffffff",
                        "on-secondary-fixed": "#001257",
                        "on-background": "#191c1f",
                        "outline": "#747878",
                        "secondary-container": "#0448ff",
                        "on-error-container": "#93000a"
                    },
                    "borderRadius": {
                        "DEFAULT": "0px",
                        "lg": "0px",
                        "xl": "0px",
                        "full": "9999px"
                    },
                    "spacing": {
                        "md": "24px",
                        "base": "4px",
                        "sm": "16px",
                        "lg": "48px",
                        "xl": "80px",
                        "xs": "8px",
                        "gutter": "1px",
                        "container-max": "1440px"
                    },
                    "fontFamily": {
                        "headline-lg": ["Hanken Grotesk"],
                        "display": ["Hanken Grotesk"],
                        "headline-lg-mobile": ["Hanken Grotesk"],
                        "body-lg": ["Inter"],
                        "headline-md": ["Hanken Grotesk"],
                        "data-mono": ["JetBrains Mono"],
                        "label-caps": ["JetBrains Mono"],
                        "body-md": ["Inter"]
                    },
                    "fontSize": {
                        "headline-lg": ["32px", {"lineHeight": "1.2", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                        "display": ["48px", {"lineHeight": "1.1", "letterSpacing": "-0.04em", "fontWeight": "800"}],
                        "headline-lg-mobile": ["24px", {"lineHeight": "1.2", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                        "body-lg": ["16px", {"lineHeight": "1.6", "letterSpacing": "0", "fontWeight": "400"}],
                        "headline-md": ["20px", {"lineHeight": "1.4", "letterSpacing": "-0.01em", "fontWeight": "600"}],
                        "data-mono": ["13px", {"lineHeight": "1", "letterSpacing": "-0.02em", "fontWeight": "400"}],
                        "label-caps": ["12px", {"lineHeight": "1", "letterSpacing": "0.1em", "fontWeight": "600"}],
                        "body-md": ["14px", {"lineHeight": "1.5", "letterSpacing": "0", "fontWeight": "400"}]
                    }
                },
            },
        }
    </script>
<style>
        body {
            background-color: #f7f9fd;
            -webkit-font-smoothing: antialiased;
        }
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
            vertical-align: middle;
        }
        .neo-grid-bg {
            background-image: 
                linear-gradient(to right, #e5e7eb 1px, transparent 1px),
                linear-gradient(to bottom, #e5e7eb 1px, transparent 1px);
            background-size: 40px 40px;
        }
        input, select {
            border-radius: 0px !important;
            transition: all 150ms cubic-bezier(0.4, 0, 0.2, 1);
        }
        input:focus, select:focus {
            box-shadow: none !important;
            border-color: #0035c6 !important;
        }
    </style>
</head>
<body class="min-h-screen flex flex-col font-body-md text-on-surface">
<!-- Top Navigation (Shell Implementation) -->
<header class="bg-surface-container-lowest flex justify-between items-center w-full px-lg h-16 border-b border-outline-variant fixed top-0 z-50">
<div class="font-headline-md text-headline-md font-bold text-primary flex items-center gap-xs">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">security</span>
            AttendancePro
        </div>
<div class="hidden md:flex gap-md items-center">
<a class="font-label-caps text-label-caps text-on-surface-variant hover:bg-surface-container-high transition-colors px-xs py-1" href="#">Help</a>
<a class="font-label-caps text-label-caps text-on-surface-variant hover:bg-surface-container-high transition-colors px-xs py-1" href="#">Contact</a>
</div>
</header>
<!-- Main Content Canvas -->
<main class="flex-grow flex items-center justify-center pt-16 neo-grid-bg">
<div class="w-full max-w-md mx-sm">
<!-- Auth Container -->
<div class="bg-white border border-primary p-lg shadow-none">
<!-- Brand Anchor -->
<div class="mb-xl text-center">
<h1 class="font-headline-lg text-headline-lg text-primary uppercase tracking-tighter mb-base">Terminal Access</h1>
<p class="font-data-mono text-data-mono text-on-surface-variant uppercase">Institutional Authentication Protocol v2.4</p>
</div>
<form class="space-y-md" onsubmit="event.preventDefault();">
<!-- Role Select -->
<div class="space-y-base">
<label class="font-label-caps text-label-caps text-primary block">Select Role</label>
<div class="relative">
<select class="w-full h-12 px-sm bg-white border border-outline-variant font-body-md appearance-none">
<option value="teacher">TEACHER</option>
<option value="admin">ADMINISTRATOR</option>
</select>
<span class="material-symbols-outlined absolute right-sm top-3 text-on-surface-variant pointer-events-none">expand_more</span>
</div>
</div>
<!-- Email Input -->
<div class="space-y-base">
<label class="font-label-caps text-label-caps text-primary block">Email Identity</label>
<input class="w-full h-12 px-sm bg-white border border-outline-variant font-body-md placeholder:opacity-30" placeholder="admin@campus.edu" type="email"/>
</div>
<!-- Password Input -->
<div class="space-y-base">
<div class="flex justify-between items-end">
<label class="font-label-caps text-label-caps text-primary">Key Phrase</label>
<a class="font-label-caps text-label-caps text-secondary hover:underline" href="#">Forgot Key?</a>
</div>
<input class="w-full h-12 px-sm bg-white border border-outline-variant font-body-md placeholder:opacity-30" placeholder="••••••••" type="password"/>
</div>
<!-- Primary Action -->
<button class="w-full h-12 bg-secondary text-on-secondary font-label-caps text-label-caps flex items-center justify-center gap-sm transition-all hover:bg-primary active:scale-[0.98] mt-base" type="submit">
                        Sign In
                        <span class="material-symbols-outlined text-[18px]">login</span>
</button>
</form>
<!-- Divider -->
<div class="relative my-xl">
<div class="absolute inset-0 flex items-center">
<span class="w-full border-t border-outline-variant"></span>
</div>
<div class="relative flex justify-center text-label-caps font-label-caps">
<span class="bg-white px-md text-on-surface-variant">SSO Hooks</span>
</div>
</div>
<!-- OAuth Buttons -->
<div class="grid grid-cols-2 gap-sm">
<button class="h-12 border border-outline-variant flex items-center justify-center gap-xs hover:bg-surface-container transition-colors">
<div class="w-5 h-5 flex items-center justify-center">
<img class="w-full h-full object-contain" data-alt="A clean vector icon of the Google logo in a minimalist geometric style, sharp edges, primary colors, centered on a white background with no shadows." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBl4xCfxgBEWWOXJ1kSuvUz1zf6wvxfG8pGxXpJkdf9TQPbLJ-l4cHHEwwfvWoYLT5b6dsCVnNupEuTKIsW2MToKRkE2bbPL4EId4dqhDpzi8ltQz9Vqle9QxnkO5zHznYIzMldJWBNqQMubzUGlGnaW2i2mY_DD6Nu5nu4ER9NvojBWwVszyhSIOxa3PWeoiwnOa91IFMBC9Vt-C5Ej1Wl775I3Bf_KYjrrk5FV15O0vrmaRFl_r2sE3PnyDugQQBdZF7ydZJblLdI"/>
</div>
<span class="font-label-caps text-[10px]">Google</span>
</button>
<button class="h-12 border border-outline-variant flex items-center justify-center gap-xs hover:bg-surface-container transition-colors">
<div class="w-5 h-5 flex items-center justify-center">
<img class="w-full h-full object-contain" data-alt="A clean vector icon of the Microsoft logo, four-color squares, sharp geometric alignment, minimalist high-contrast digital professional style, centered." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhTwZiXeqlXfW-DgdCqLUX7yPzPI500fP0eM3gi5aQ5Dc0BxOfqUapZzZ6UEhqzWiYCusEJx7pfLzkeANZqED2ehPceOKC-A50HyNCeuiJjHl56G878NAuGZCSMb6_YkHSgeuP3R2hHHbwHhXe7YECg1cXGVnQS-amzz1bu73z7BtRKjWkvjr4cbHnhBGZdqtKr4vSf-MYBMHruQoQMgi2yYefTmHaJwnalkpdw-A7bzuwOn7XdMo7KogFQU8jTE7IxqL4hQsl7fCH"/>
</div>
<span class="font-label-caps text-[10px]">Microsoft</span>
</button>
</div>
<!-- Privacy/Legal Footnote -->
<p class="mt-xl text-center font-data-mono text-[10px] text-on-surface-variant leading-relaxed">
                    ACCESS TO THIS TERMINAL IS MONITORED. <br/>
                    UNAUTHORIZED LOGINS ARE LOGGED BY SYSTEM IP.
                </p>
</div>
</div>
</main>
<!-- Visual Element: Background Identity -->
<div class="fixed top-24 right-24 opacity-[0.03] pointer-events-none select-none hidden lg:block">
<span class="font-display text-[240px] font-extrabold leading-none">AP</span>
</div>
<!-- Footer Component -->
<footer class="fixed bottom-0 left-0 right-0 flex justify-between items-center px-lg py-sm z-40 bg-surface-container border-t border-outline-variant">
<div class="font-label-caps text-label-caps text-on-surface-variant">
            © 2024 Institutional Attendance Systems. Precision Grade Terminal.
        </div>
<div class="flex gap-md">
<a class="font-data-mono text-data-mono text-on-surface-variant hover:text-primary transition-opacity duration-150" href="#">Privacy Policy</a>
<a class="font-data-mono text-data-mono text-on-surface-variant hover:text-primary transition-opacity duration-150" href="#">System Status</a>
<a class="font-data-mono text-data-mono text-on-surface-variant hover:text-primary transition-opacity duration-150" href="#">Data Export</a>
</div>
</footer>
<script>
        // Simple Micro-interactions
        document.querySelectorAll('input').forEach(input => {
            input.addEventListener('focus', () => {
                input.parentElement.querySelector('label').style.color = '#0035c6';
            });
            input.addEventListener('blur', () => {
                input.parentElement.querySelector('label').style.color = '#000000';
            });
        });

        // Form submission loading state simulation
        const loginBtn = document.querySelector('button[type="submit"]');
        const originalText = loginBtn.innerHTML;

        loginBtn.addEventListener('click', (e) => {
            loginBtn.innerHTML = '<span class="material-symbols-outlined animate-spin">progress_activity</span> AUTHENTICATING...';
            loginBtn.classList.add('opacity-80');
            loginBtn.disabled = true;
            
            setTimeout(() => {
                loginBtn.innerHTML = originalText;
                loginBtn.classList.remove('opacity-80');
                loginBtn.disabled = false;
            }, 1500);
        });
    </script>
</body></html>
```

## Screen 2: portal router
```html
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>AttendancePro | Portal Router</title>
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<!-- Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;600;700;800&amp;family=Inter:wght@400;500;600&amp;family=JetBrains+Mono:wght@400;600&amp;display=swap" rel="stylesheet"/>
<!-- Material Symbols -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
      tailwind.config = {
        darkMode: "class",
        theme: {
          extend: {
            "colors": {
                    "on-surface-variant": "#444748",
                    "surface-container-low": "#f2f4f8",
                    "on-tertiary-fixed": "#191c1d",
                    "on-primary-fixed": "#1c1b1b",
                    "surface-container": "#eceef2",
                    "surface-variant": "#e0e2e6",
                    "surface-dim": "#d8dade",
                    "inverse-surface": "#2d3134",
                    "primary": "#000000",
                    "secondary-fixed-dim": "#b9c3ff",
                    "primary-fixed-dim": "#c8c6c5",
                    "on-tertiary-fixed-variant": "#454748",
                    "secondary-fixed": "#dde1ff",
                    "surface-container-highest": "#e0e2e6",
                    "outline-variant": "#c4c7c7",
                    "surface-tint": "#5f5e5e",
                    "tertiary-fixed-dim": "#c5c7c8",
                    "surface-container-lowest": "#ffffff",
                    "secondary": "#0035c6",
                    "on-secondary": "#ffffff",
                    "tertiary": "#000000",
                    "surface": "#f7f9fd",
                    "tertiary-container": "#191c1d",
                    "error-container": "#ffdad6",
                    "on-secondary-container": "#d6daff",
                    "on-primary": "#ffffff",
                    "inverse-on-surface": "#eff1f5",
                    "on-primary-container": "#858383",
                    "on-tertiary": "#ffffff",
                    "tertiary-fixed": "#e1e3e4",
                    "primary-fixed": "#e5e2e1",
                    "primary-container": "#1c1b1b",
                    "on-secondary-fixed-variant": "#0033c0",
                    "on-surface": "#191c1f",
                    "error": "#ba1a1a",
                    "on-primary-fixed-variant": "#474746",
                    "surface-bright": "#f7f9fd",
                    "on-tertiary-container": "#828485",
                    "inverse-primary": "#c8c6c5",
                    "background": "#f7f9fd",
                    "surface-container-high": "#e6e8ec",
                    "on-error": "#ffffff",
                    "on-secondary-fixed": "#001257",
                    "on-background": "#191c1f",
                    "outline": "#747878",
                    "secondary-container": "#0448ff",
                    "on-error-container": "#93000a"
            },
            "borderRadius": {
                    "DEFAULT": "0px",
                    "lg": "0px",
                    "xl": "0px",
                    "full": "9999px"
            },
            "spacing": {
                    "md": "24px",
                    "base": "4px",
                    "sm": "16px",
                    "lg": "48px",
                    "xl": "80px",
                    "xs": "8px",
                    "gutter": "1px",
                    "container-max": "1440px"
            },
            "fontFamily": {
                    "headline-lg": ["Hanken Grotesk"],
                    "display": ["Hanken Grotesk"],
                    "body-lg": ["Inter"],
                    "headline-md": ["Hanken Grotesk"],
                    "data-mono": ["JetBrains Mono"],
                    "label-caps": ["JetBrains Mono"],
                    "body-md": ["Inter"]
            }
          }
        }
      }
    </script>
<style>
        body {
            background-color: #f8f9fa; /* Matte Off-White */
            color: #1a1a1a;
            -webkit-font-smoothing: antialiased;
        }
        .hairline-border {
            border: 1px solid #E5E7EB;
        }
        .ticker-animation {
            animation: ticker 30s linear infinite;
        }
        @keyframes ticker {
            0% { transform: translateX(100%); }
            100% { transform: translateX(-100%); }
        }
        .portal-card:hover {
            background-color: #1a1a1a;
            color: #ffffff;
        }
        .portal-card:hover .portal-icon {
            color: #ffffff;
        }
    </style>
</head>
<body class="min-h-screen flex flex-col">
<!-- Announcement Ticker -->
<header class="w-full bg-secondary-container text-on-secondary overflow-hidden h-10 flex items-center z-50">
<div class="whitespace-nowrap ticker-animation font-label-caps text-label-caps flex gap-xl items-center">
<span>ANN: EMERGENCY WEATHER DRILL SCHEDULED FOR FRIDAY 14:00. ALL STAFF REPORT TO DESIGNATED AREAS.</span>
<span>DATA: ATTENDANCE RESYNC COMPLETED FOR Q3 TERMINALS.</span>
<span>MSG: NEW STUDENT REGISTRATION IS NOW OPEN FOR THE UPCOMING ACADEMIC SEMESTER.</span>
<span>ANN: SYSTEM MAINTENANCE WINDOW COMMENCING SATURDAY 22:00.</span>
</div>
</header>
<!-- Top Navigation Bar (Shared Component Logic) -->
<nav class="bg-surface-container-lowest text-primary font-headline-md text-headline-md flex justify-between items-center w-full px-lg h-16 border-b border-outline-variant">
<div class="font-bold text-primary tracking-tighter">
            AttendancePro
        </div>
<div class="hidden md:flex items-center gap-md">
<a class="text-secondary border-b-2 border-secondary pb-1 font-label-caps text-label-caps" href="#">Dashboard</a>
<a class="text-on-surface-variant hover:bg-surface-container-high transition-colors font-label-caps text-label-caps px-2 py-1" href="#">Reports</a>
<a class="text-on-surface-variant hover:bg-surface-container-high transition-colors font-label-caps text-label-caps px-2 py-1" href="#">Settings</a>
</div>
<div class="flex items-center gap-sm">
<span class="material-symbols-outlined cursor-pointer hover:bg-surface-container-high p-2 transition-colors">notifications</span>
<span class="material-symbols-outlined cursor-pointer hover:bg-surface-container-high p-2 transition-colors">account_circle</span>
</div>
</nav>
<main class="flex-grow container mx-auto px-sm md:px-lg py-xl max-w-container-max">
<!-- Hero Section -->
<div class="mb-xl max-w-2xl">
<h1 class="font-display text-display mb-md">Precision Grade Terminal</h1>
<p class="font-body-lg text-body-lg text-on-surface-variant">
                Select your designated access point to proceed. This terminal is monitored and restricted to authorized Institutional Attendance Systems personnel only.
            </p>
</div>
<!-- Portal Router Bento Grid -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-md mb-xl">
<!-- Admin Portal Card -->
<a class="portal-card hairline-border bg-white p-lg transition-all duration-200 group flex flex-col justify-between min-h-[400px]" href="#">
<div>
<span class="material-symbols-outlined portal-icon text-secondary text-5xl mb-md transition-colors" style="font-variation-settings: 'FILL' 1;">admin_panel_settings</span>
<h2 class="font-headline-lg text-headline-lg mb-sm">Admin Portal</h2>
<p class="font-body-md text-body-md opacity-80 max-w-sm">
                        Comprehensive oversight for department heads. Manage staff logs, institutional reporting, and system-wide configurations.
                    </p>
</div>
<div class="flex items-center justify-between mt-lg">
<span class="font-label-caps text-label-caps tracking-widest uppercase">Entry Protocol 01A</span>
<span class="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
</div>
</a>
<!-- Teacher Portal Card -->
<a class="portal-card hairline-border bg-white p-lg transition-all duration-200 group flex flex-col justify-between min-h-[400px]" href="#">
<div>
<span class="material-symbols-outlined portal-icon text-secondary text-5xl mb-md transition-colors" style="font-variation-settings: 'FILL' 1;">person_book</span>
<h2 class="font-headline-lg text-headline-lg mb-sm">Teacher Portal</h2>
<p class="font-body-md text-body-md opacity-80 max-w-sm">
                        Daily attendance tracking and classroom management. Quick-scan student IDs and generate real-time period logs.
                    </p>
</div>
<div class="flex items-center justify-between mt-lg">
<span class="font-label-caps text-label-caps tracking-widest uppercase">Entry Protocol 02B</span>
<span class="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
</div>
</a>
</div>
<!-- System Status & Sub-Navigation -->
<div class="grid grid-cols-1 lg:grid-cols-3 gap-md">
<!-- System Status Card -->
<div class="lg:col-span-2 hairline-border bg-white p-md flex items-center justify-between">
<div class="flex items-center gap-md">
<div class="relative flex h-3 w-3">
<span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-container opacity-75"></span>
<span class="relative inline-flex rounded-full h-3 w-3 bg-secondary-container"></span>
</div>
<div>
<h3 class="font-label-caps text-label-caps mb-1">Central System Status</h3>
<p class="font-data-mono text-data-mono">ALL SYSTEMS OPERATIONAL // UPTIME: 99.98%</p>
</div>
</div>
<div class="hidden md:block">
<p class="font-data-mono text-data-mono text-on-surface-variant">NODE: TERMINAL_MAIN_CAMPUS_04</p>
</div>
</div>
<!-- Quick Action Card -->
<div class="hairline-border bg-secondary p-md flex items-center justify-between text-white cursor-pointer hover:bg-primary transition-colors">
<div class="flex items-center gap-sm">
<span class="material-symbols-outlined">qr_code_scanner</span>
<span class="font-label-caps text-label-caps">Quick Scan Utility</span>
</div>
<span class="material-symbols-outlined">launch</span>
</div>
</div>
</main>
<!-- Animated Element Placeholder (Atmospheric Texture) -->
<div class="fixed inset-0 pointer-events-none opacity-[0.03] z-[-1]">

</div>
<!-- Footer (Shared Component Logic) -->
<footer class="bg-surface-container text-on-surface-variant font-data-mono text-data-mono fixed bottom-0 left-0 right-0 flex flex-col md:flex-row justify-between items-center px-lg py-sm z-40 border-t border-outline-variant">
<div class="font-label-caps text-label-caps">
            © 2024 INSTITUTIONAL ATTENDANCE SYSTEMS. PRECISION GRADE TERMINAL.
        </div>
<div class="flex gap-md mt-2 md:mt-0">
<a class="hover:text-primary transition-opacity duration-150" href="#">Privacy Policy</a>
<a class="hover:text-primary transition-opacity duration-150" href="#">System Status</a>
<a class="hover:text-primary transition-opacity duration-150" href="#">Data Export</a>
</div>
</footer>
<!-- Bottom Nav for Mobile Only -->
<div class="md:hidden fixed bottom-14 left-0 right-0 bg-surface-container-lowest flex justify-around p-sm hairline-border z-50">
<div class="flex flex-col items-center gap-xs text-secondary border-b-2 border-secondary pb-1">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">dashboard</span>
<span class="font-label-caps text-[10px]">Overview</span>
</div>
<div class="flex flex-col items-center gap-xs text-on-surface-variant opacity-70">
<span class="material-symbols-outlined">checklist</span>
<span class="font-label-caps text-[10px]">Log</span>
</div>
<div class="flex flex-col items-center gap-xs text-on-surface-variant opacity-70">
<span class="material-symbols-outlined">badge</span>
<span class="font-label-caps text-[10px]">Staff</span>
</div>
</div>
<script>
        // Micro-interaction for hover states on portal cards
        document.querySelectorAll('.portal-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                // Potential logic for adding subtle sound effects or data animations
            });
        });

        // Current Time Clock for Data Integrity
        function updateClock() {
            const clock = document.createElement('div');
            // This is just a logic placeholder
        }
    </script>
</body></html>
```

## Screen 3: Teacher Attendance Dashboard
```html
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>AttendancePro | Teacher Terminal</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;600;700;800&amp;family=Inter:wght@400;500;600&amp;family=JetBrains+Mono:wght@400;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        /* Custom scrollbar for neo-minimalist look */
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #f1f1f1; }
        ::-webkit-scrollbar-thumb { background: #000; }
        
        .hairline-grid {
            box-shadow: 0 0 0 1px #e5e7eb;
        }

        .toggle-group input:checked + label {
            background-color: #0035c6; /* Solid Cobalt */
            color: #ffffff;
            border-color: #0035c6;
        }
    </style>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-surface-variant": "#444748",
                        "surface-container-low": "#f2f4f8",
                        "on-tertiary-fixed": "#191c1d",
                        "on-primary-fixed": "#1c1b1b",
                        "surface-container": "#eceef2",
                        "surface-variant": "#e0e2e6",
                        "surface-dim": "#d8dade",
                        "inverse-surface": "#2d3134",
                        "primary": "#000000",
                        "secondary-fixed-dim": "#b9c3ff",
                        "primary-fixed-dim": "#c8c6c5",
                        "on-tertiary-fixed-variant": "#454748",
                        "secondary-fixed": "#dde1ff",
                        "surface-container-highest": "#e0e2e6",
                        "outline-variant": "#c4c7c7",
                        "surface-tint": "#5f5e5e",
                        "tertiary-fixed-dim": "#c5c7c8",
                        "surface-container-lowest": "#ffffff",
                        "secondary": "#0035c6",
                        "on-secondary": "#ffffff",
                        "tertiary": "#000000",
                        "surface": "#f7f9fd",
                        "tertiary-container": "#191c1d",
                        "error-container": "#ffdad6",
                        "on-secondary-container": "#d6daff",
                        "on-primary": "#ffffff",
                        "inverse-on-surface": "#eff1f5",
                        "on-primary-container": "#858383",
                        "on-tertiary": "#ffffff",
                        "tertiary-fixed": "#e1e3e4",
                        "primary-fixed": "#e5e2e1",
                        "primary-container": "#1c1b1b",
                        "on-secondary-fixed-variant": "#0033c0",
                        "on-surface": "#191c1f",
                        "error": "#ba1a1a",
                        "on-primary-fixed-variant": "#474746",
                        "surface-bright": "#f7f9fd",
                        "on-tertiary-container": "#828485",
                        "inverse-primary": "#c8c6c5",
                        "background": "#f7f9fd",
                        "surface-container-high": "#e6e8ec",
                        "on-error": "#ffffff",
                        "on-secondary-fixed": "#001257",
                        "on-background": "#191c1f",
                        "outline": "#747878",
                        "secondary-container": "#0448ff",
                        "on-error-container": "#93000a"
                    },
                    "borderRadius": {
                        "DEFAULT": "0px",
                        "lg": "0px",
                        "xl": "0px",
                        "full": "9999px"
                    },
                    "spacing": {
                        "md": "24px",
                        "base": "4px",
                        "sm": "16px",
                        "lg": "48px",
                        "xl": "80px",
                        "xs": "8px",
                        "gutter": "1px",
                        "container-max": "1440px"
                    },
                    "fontFamily": {
                        "headline-lg": ["Hanken Grotesk"],
                        "display": ["Hanken Grotesk"],
                        "body-lg": ["Inter"],
                        "headline-md": ["Hanken Grotesk"],
                        "data-mono": ["JetBrains Mono"],
                        "label-caps": ["JetBrains Mono"],
                        "body-md": ["Inter"]
                    }
                }
            }
        }
    </script>
</head>
<body class="bg-background text-on-surface font-body-md selection:bg-secondary selection:text-white">
<!-- TopNavBar: Shared Component -->
<header class="bg-surface-container-lowest border-b border-outline-variant flex justify-between items-center w-full px-lg h-16 fixed top-0 z-50">
<div class="flex items-center gap-xl">
<span class="font-headline-md text-headline-md font-bold text-primary tracking-tighter">AttendancePro</span>
<nav class="hidden md:flex gap-md h-full items-center">
<a class="font-label-caps text-label-caps text-secondary border-b-2 border-secondary pb-1 transition-all duration-100" href="#">Dashboard</a>
<a class="font-label-caps text-label-caps text-on-surface-variant hover:bg-surface-container-high px-xs transition-colors transition-all duration-100" href="#">Reports</a>
<a class="font-label-caps text-label-caps text-on-surface-variant hover:bg-surface-container-high px-xs transition-colors transition-all duration-100" href="#">Settings</a>
</nav>
</div>
<div class="flex items-center gap-sm">
<div class="relative group">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">search</span>
<input class="bg-surface-variant/30 border border-outline-variant py-2 pl-10 pr-4 text-xs font-body-md focus:outline-none focus:border-primary w-64 transition-all" placeholder="Search students..." type="text"/>
</div>
<button class="material-symbols-outlined text-on-surface-variant hover:bg-surface-container-high p-2 transition-colors">notifications</button>
<button class="material-symbols-outlined text-on-surface-variant hover:bg-surface-container-high p-2 transition-colors">account_circle</button>
</div>
</header>
<!-- SideNavBar: Shared Component -->
<aside class="fixed h-full left-0 w-64 bg-tertiary-container border-r border-outline-variant flex flex-col py-md z-40 mt-16">
<div class="px-md mb-lg">
<div class="flex items-center gap-sm mb-4">
<div class="w-10 h-10 bg-on-tertiary-fixed-variant flex items-center justify-center">
<span class="material-symbols-outlined text-on-tertiary">school</span>
</div>
<div>
<p class="font-label-caps text-label-caps text-on-tertiary leading-none">Main Campus</p>
<p class="font-body-md text-[10px] text-on-tertiary-container opacity-70">Admin Terminal</p>
</div>
</div>
<button class="w-full bg-secondary text-white py-2 font-label-caps text-label-caps flex items-center justify-center gap-2 hover:brightness-110 transition-all">
<span class="material-symbols-outlined text-sm">qr_code_scanner</span>
                Quick Scan
            </button>
</div>
<nav class="flex-1 space-y-1">
<a class="flex items-center gap-sm px-md py-3 text-on-tertiary-container opacity-70 hover:bg-on-tertiary-fixed-variant transition-colors" href="#">
<span class="material-symbols-outlined">dashboard</span>
<span class="font-label-caps text-label-caps">Overview</span>
</a>
<a class="flex items-center gap-sm px-md py-3 border-l-4 border-secondary text-on-tertiary bg-transparent transition-colors" href="#">
<span class="material-symbols-outlined">checklist</span>
<span class="font-label-caps text-label-caps">Attendance</span>
</a>
<a class="flex items-center gap-sm px-md py-3 text-on-tertiary-container opacity-70 hover:bg-on-tertiary-fixed-variant transition-colors" href="#">
<span class="material-symbols-outlined">group</span>
<span class="font-label-caps text-label-caps">Students</span>
</a>
<a class="flex items-center gap-sm px-md py-3 text-on-tertiary-container opacity-70 hover:bg-on-tertiary-fixed-variant transition-colors" href="#">
<span class="material-symbols-outlined">badge</span>
<span class="font-label-caps text-label-caps">Staff</span>
</a>
<a class="flex items-center gap-sm px-md py-3 text-on-tertiary-container opacity-70 hover:bg-on-tertiary-fixed-variant transition-colors" href="#">
<span class="material-symbols-outlined">calendar_month</span>
<span class="font-label-caps text-label-caps">Schedule</span>
</a>
</nav>
<div class="mt-auto px-md space-y-1">
<a class="flex items-center gap-sm py-2 text-on-tertiary-container opacity-70 hover:text-on-tertiary transition-colors" href="#">
<span class="material-symbols-outlined text-sm">help</span>
<span class="font-label-caps text-[10px]">Support</span>
</a>
<a class="flex items-center gap-sm py-2 text-on-tertiary-container opacity-70 hover:text-error transition-colors" href="#">
<span class="material-symbols-outlined text-sm">logout</span>
<span class="font-label-caps text-[10px]">Logout</span>
</a>
</div>
</aside>
<!-- Main Content Area -->
<main class="pl-64 pt-16 pb-20 min-h-screen">
<!-- Local Header/Dashboard Controls -->
<div class="bg-white border-b border-outline-variant px-lg py-md flex flex-col md:flex-row justify-between items-start md:items-center gap-md">
<div>
<p class="font-label-caps text-label-caps text-on-surface-variant mb-1">SESSION CONTROL</p>
<h1 class="font-headline-lg text-headline-lg text-primary tracking-tight">Daily Attendance Log</h1>
</div>
<div class="flex flex-wrap gap-sm items-end">
<div class="flex flex-col gap-1">
<label class="font-label-caps text-[10px] text-on-surface-variant">CURRENT DATE
<div class="hairline-grid bg-surface-container-lowest px-4 py-2 flex items-center gap-2">
<span class="material-symbols-outlined text-sm">calendar_today</span>
<span class="font-data-mono text-data-mono font-bold">OCT 24, 2024</span>
</div>
</label></div>
<div class="flex flex-col gap-1">
<label class="font-label-caps text-[10px] text-on-surface-variant">ACTIVE CLASS
<select class="hairline-grid bg-surface-container-lowest px-4 py-2 font-body-md border-0 focus:ring-1 focus:ring-primary text-sm pr-10 cursor-pointer">
<option>Grade 10 - Mathematics (Room 402)</option>
<option>Grade 10 - Physics (Lab 1)</option>
<option>Grade 11 - Calculus (Room 105)</option>
</select>
</label></div>
</div>
</div>
<!-- Attendance Table -->
<div class="px-lg py-lg">
<div class="bg-white border border-outline-variant">
<table class="w-full border-collapse">
<thead>
<tr class="bg-surface border-b border-outline-variant">
<th class="p-4 text-left font-label-caps text-label-caps text-on-surface-variant border-r border-outline-variant w-16">PHOTO</th>
<th class="p-4 text-left font-label-caps text-label-caps text-on-surface-variant border-r border-outline-variant w-32">STUDENT ID</th>
<th class="p-4 text-left font-label-caps text-label-caps text-on-surface-variant border-r border-outline-variant">FULL NAME</th>
<th class="p-4 text-center font-label-caps text-label-caps text-on-surface-variant">ATTENDANCE STATUS</th>
</tr>
</thead>
<tbody class="divide-y divide-outline-variant">
<!-- Row Template -->
<script>
                            const students = [
                                { id: '2024-001', name: 'ANDERSON, JULIAN' },
                                { id: '2024-002', name: 'BAKER, SARAH' },
                                { id: '2024-003', name: 'CHEN, WEI' },
                                { id: '2024-004', name: 'DIAZ, RAMIRO' },
                                { id: '2024-005', name: 'EVANS, BROOKE' },
                                { id: '2024-006', name: 'FITZGERALD, LIAM' },
                                { id: '2024-007', name: 'GARCIA, ELENA' },
                                { id: '2024-008', name: 'HASSAN, AMIRA' },
                                { id: '2024-009', name: 'IRWIN, ROBERT' },
                                { id: '2024-010', name: 'JOHNSON, CLARA' },
                                { id: '2024-011', name: 'KHAN, ZAYN' },
                                { id: '2024-012', name: 'LOPEZ, SOFIA' }
                            ];

                            students.forEach((student, index) => {
                                document.write(`
                                    <tr class="hover:bg-surface-container-low transition-colors group">
                                        <td class="p-3 border-r border-outline-variant text-center">
                                            <div class="w-10 h-10 mx-auto bg-surface-variant flex items-center justify-center grayscale group-hover:grayscale-0 transition-all overflow-hidden">
                                                <img src="placeholder" data-alt="A clinical, close-up portrait of a diverse high school student against a flat neutral background. The lighting is studio-quality, high-key, and professional. The aesthetic is minimalist and institutional, matching a high-end school administration software system." class="w-full h-full object-cover">
                                            </div>
                                        </td>
                                        <td class="p-4 border-r border-outline-variant">
                                            <span class="font-data-mono text-data-mono text-secondary">${student.id}</span>
                                        </td>
                                        <td class="p-4 border-r border-outline-variant">
                                            <span class="font-body-md font-semibold tracking-tight">${student.name}</span>
                                        </td>
                                        <td class="p-4">
                                            <div class="flex justify-center items-center gap-0 toggle-group">
                                                <div class="flex items-center">
                                                    <input type="radio" id="p-${index}" name="status-${index}" value="present" class="hidden" checked>
                                                    <label for="p-${index}" class="px-6 py-2 border border-primary text-primary font-label-caps text-label-caps cursor-pointer hover:bg-surface-container transition-all select-none">PRESENT</label>
                                                </div>
                                                <div class="flex items-center">
                                                    <input type="radio" id="a-${index}" name="status-${index}" value="absent" class="hidden">
                                                    <label for="a-${index}" class="px-6 py-2 border-y border-r border-primary text-primary font-label-caps text-label-caps cursor-pointer hover:bg-surface-container transition-all select-none">ABSENT</label>
                                                </div>
                                                <div class="flex items-center">
                                                    <input type="radio" id="l-${index}" name="status-${index}" value="late" class="hidden">
                                                    <label for="l-${index}" class="px-6 py-2 border-y border-r border-primary text-primary font-label-caps text-label-caps cursor-pointer hover:bg-surface-container transition-all select-none">LATE</label>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                `);
                            });
                        </script>
</tbody>
</table>
</div>
<div class="mt-lg p-lg bg-surface-container-low border border-dashed border-outline flex flex-col items-center gap-md">
<span class="material-symbols-outlined text-4xl text-on-surface-variant opacity-30">inventory_2</span>
<p class="font-body-md text-on-surface-variant max-w-md text-center">Data Integrity Check: All student status changes are logged with timestamp and geolocation to ensure compliance with institutional reporting standards.</p>
</div>
</div>
</main>
<!-- Bottom Action Bar -->
<footer class="fixed bottom-0 left-64 right-0 bg-white border-t border-outline-variant flex justify-between items-center px-lg h-20 z-50">
<div class="flex items-center gap-lg">
<div class="flex flex-col">
<span class="font-label-caps text-[10px] text-on-surface-variant">TOTAL STUDENTS</span>
<span class="font-headline-md text-headline-md text-primary leading-tight">24</span>
</div>
<div class="h-8 w-px bg-outline-variant"></div>
<div class="flex gap-4">
<div class="flex items-center gap-2">
<div class="w-2 h-2 bg-secondary"></div>
<span class="font-label-caps text-[10px]">18 PRESENT</span>
</div>
<div class="flex items-center gap-2">
<div class="w-2 h-2 border border-primary"></div>
<span class="font-label-caps text-[10px]">4 ABSENT</span>
</div>
<div class="flex items-center gap-2">
<div class="w-2 h-2 bg-primary"></div>
<span class="font-label-caps text-[10px]">2 LATE</span>
</div>
</div>
</div>
<div class="flex items-center gap-sm">
<button class="px-md py-3 border border-outline-variant font-label-caps text-label-caps hover:bg-on-tertiary-fixed-variant hover:text-white transition-all">
                EXPORT CSV
            </button>
<button class="px-xl py-3 bg-secondary text-white font-label-caps text-label-caps flex items-center gap-sm hover:brightness-125 transition-all shadow-lg shadow-secondary/20">
<span class="material-symbols-outlined text-sm">cloud_upload</span>
                SUBMIT TO DATABASE
            </button>
</div>
</footer>
<!-- Global Footer Overlay (Shared Component logic) -->
<div class="fixed bottom-0 left-64 right-0 flex justify-between items-center px-lg py-1 bg-surface-container-high/50 text-[9px] font-data-mono z-[60] pointer-events-none">
<span class="text-on-surface-variant/50">© 2024 Institutional Attendance Systems. Precision Grade Terminal.</span>
<div class="flex gap-4 uppercase">
<span>System Status: Online</span>
<span>Latency: 14ms</span>
</div>
</div>
<script>
        // Micro-interaction for feedback
        document.querySelectorAll('.toggle-group input').forEach(input => {
            input.addEventListener('change', () => {
                // Potential for adding subtle haptic or visual chime
                console.log(`Status updated for student row`);
            });
        });

        // Submit button interaction
        const submitBtn = document.querySelector('button.bg-secondary');
        submitBtn.addEventListener('click', () => {
            submitBtn.innerHTML = `<span class="material-symbols-outlined animate-spin text-sm">sync</span> SYNCING...`;
            setTimeout(() => {
                submitBtn.innerHTML = `<span class="material-symbols-outlined text-sm">check_circle</span> SUBMITTED`;
                submitBtn.classList.remove('bg-secondary');
                submitBtn.classList.add('bg-primary');
            }, 1200);
        });
    </script>
</body></html>
```

## Screen 4: Admin Analytics & Management Page
```html
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>AttendancePro Admin Terminal</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;600;700;800&family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;600&family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@100..900&family=Inter:wght@100..900&family=JetBrains+Mono:wght@100..900&display=swap" rel="stylesheet"/>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
            vertical-align: middle;
        }
        /* Custom scrollbar for high-density UI */
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: #f1f1f1; }
        ::-webkit-scrollbar-thumb { background: #1a1a1a; }
        
        .hairline-grid {
            display: grid;
            gap: 1px;
            background-color: #E5E7EB;
            border: 1px solid #E5E7EB;
        }
        .hairline-grid > * {
            background-color: #FFFFFF;
        }
        .docked-fixed {
            position: fixed;
            z-index: 50;
        }
    </style>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-surface-variant": "#444748",
                        "surface-container-low": "#f2f4f8",
                        "on-tertiary-fixed": "#191c1d",
                        "on-primary-fixed": "#1c1b1b",
                        "surface-container": "#eceef2",
                        "surface-variant": "#e0e2e6",
                        "surface-dim": "#d8dade",
                        "inverse-surface": "#2d3134",
                        "primary": "#000000",
                        "secondary-fixed-dim": "#b9c3ff",
                        "primary-fixed-dim": "#c8c6c5",
                        "on-tertiary-fixed-variant": "#454748",
                        "secondary-fixed": "#dde1ff",
                        "surface-container-highest": "#e0e2e6",
                        "outline-variant": "#c4c7c7",
                        "surface-tint": "#5f5e5e",
                        "tertiary-fixed-dim": "#c5c7c8",
                        "surface-container-lowest": "#ffffff",
                        "secondary": "#0035c6",
                        "on-secondary": "#ffffff",
                        "tertiary": "#000000",
                        "surface": "#f7f9fd",
                        "tertiary-container": "#191c1d",
                        "error-container": "#ffdad6",
                        "on-secondary-container": "#d6daff",
                        "on-primary": "#ffffff",
                        "inverse-on-surface": "#eff1f5",
                        "on-primary-container": "#858383",
                        "on-tertiary": "#ffffff",
                        "tertiary-fixed": "#e1e3e4",
                        "primary-fixed": "#e5e2e1",
                        "primary-container": "#1c1b1b",
                        "on-secondary-fixed-variant": "#0033c0",
                        "on-surface": "#191c1f",
                        "error": "#ba1a1a",
                        "on-primary-fixed-variant": "#474746",
                        "surface-bright": "#f7f9fd",
                        "on-tertiary-container": "#828485",
                        "inverse-primary": "#c8c6c5",
                        "background": "#f7f9fd",
                        "surface-container-high": "#e6e8ec",
                        "on-error": "#ffffff",
                        "on-secondary-fixed": "#001257",
                        "on-background": "#191c1f",
                        "outline": "#747878",
                        "secondary-container": "#0448ff",
                        "on-error-container": "#93000a"
                    },
                    "borderRadius": {
                        "DEFAULT": "0rem",
                        "lg": "0rem",
                        "xl": "0rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "md": "24px",
                        "base": "4px",
                        "sm": "16px",
                        "lg": "48px",
                        "xl": "80px",
                        "xs": "8px",
                        "gutter": "1px",
                        "container-max": "1440px"
                    },
                    "fontFamily": {
                        "headline-lg": ["Hanken Grotesk"],
                        "display": ["Hanken Grotesk"],
                        "body-lg": ["Inter"],
                        "headline-md": ["Hanken Grotesk"],
                        "data-mono": ["JetBrains Mono"],
                        "label-caps": ["JetBrains Mono"],
                        "body-md": ["Inter"]
                    },
                    "fontSize": {
                        "headline-lg": ["32px", {"lineHeight": "1.2", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                        "display": ["48px", {"lineHeight": "1.1", "letterSpacing": "-0.04em", "fontWeight": "800"}],
                        "headline-md": ["20px", {"lineHeight": "1.4", "letterSpacing": "-0.01em", "fontWeight": "600"}],
                        "data-mono": ["13px", {"lineHeight": "1", "letterSpacing": "-0.02em", "fontWeight": "400"}],
                        "label-caps": ["12px", {"lineHeight": "1", "letterSpacing": "0.1em", "fontWeight": "600"}],
                        "body-md": ["14px", {"lineHeight": "1.5", "letterSpacing": "0", "fontWeight": "400"}]
                    }
                },
            },
        }
    </script>
</head>
<body class="bg-background text-on-surface font-body-md overflow-x-hidden">
<!-- Sidebar Navigation Shell -->
<aside class="fixed h-full left-0 w-64 bg-tertiary-container dark:bg-tertiary-container border-r border-outline-variant flex flex-col py-md z-50">
<div class="px-md mb-xl">
<div class="flex items-center gap-xs">
<div class="w-8 h-8 bg-on-tertiary flex items-center justify-center">
<span class="material-symbols-outlined text-tertiary-container" style="font-variation-settings: 'FILL' 1;">terminal</span>
</div>
<div>
<h1 class="font-headline-md text-headline-md font-bold text-on-tertiary leading-none">Main Campus</h1>
<p class="font-label-caps text-[10px] text-on-tertiary-container opacity-70">Admin Terminal</p>
</div>
</div>
</div>
<nav class="flex-grow flex flex-col gap-base">
<!-- Active Tab: Overview -->
<a class="flex items-center gap-sm px-md py-sm border-l-4 border-secondary text-on-tertiary bg-transparent transition-all duration-200" href="#">
<span class="material-symbols-outlined" data-icon="dashboard">dashboard</span>
<span class="font-label-caps text-label-caps">Overview</span>
</a>
<a class="flex items-center gap-sm px-md py-sm text-on-tertiary-container opacity-70 hover:bg-on-tertiary-fixed-variant hover:opacity-100 transition-all duration-200" href="#">
<span class="material-symbols-outlined" data-icon="checklist">checklist</span>
<span class="font-label-caps text-label-caps">Attendance</span>
</a>
<a class="flex items-center gap-sm px-md py-sm text-on-tertiary-container opacity-70 hover:bg-on-tertiary-fixed-variant hover:opacity-100 transition-all duration-200" href="#">
<span class="material-symbols-outlined" data-icon="group">group</span>
<span class="font-label-caps text-label-caps">Students</span>
</a>
<a class="flex items-center gap-sm px-md py-sm text-on-tertiary-container opacity-70 hover:bg-on-tertiary-fixed-variant hover:opacity-100 transition-all duration-200" href="#">
<span class="material-symbols-outlined" data-icon="badge">badge</span>
<span class="font-label-caps text-label-caps">Staff</span>
</a>
<a class="flex items-center gap-sm px-md py-sm text-on-tertiary-container opacity-70 hover:bg-on-tertiary-fixed-variant hover:opacity-100 transition-all duration-200" href="#">
<span class="material-symbols-outlined" data-icon="calendar_month">calendar_month</span>
<span class="font-label-caps text-label-caps">Schedule</span>
</a>
</nav>
<div class="px-md mt-auto pt-md border-t border-on-tertiary-fixed-variant/30 flex flex-col gap-xs">
<button class="bg-secondary w-full py-sm font-label-caps text-label-caps text-on-secondary flex items-center justify-center gap-xs hover:bg-on-secondary-fixed-variant transition-colors">
<span class="material-symbols-outlined text-[18px]" data-icon="qr_code_scanner">qr_code_scanner</span>
                Quick Scan
            </button>
<a class="flex items-center gap-sm px-md py-sm text-on-tertiary-container opacity-70 hover:text-on-tertiary transition-colors" href="#">
<span class="material-symbols-outlined" data-icon="help">help</span>
<span class="font-label-caps text-label-caps">Support</span>
</a>
<a class="flex items-center gap-sm px-md py-sm text-on-tertiary-container opacity-70 hover:text-error transition-colors" href="#">
<span class="material-symbols-outlined" data-icon="logout">logout</span>
<span class="font-label-caps text-label-caps">Logout</span>
</a>
</div>
</aside>
<!-- Main Content Canvas -->
<main class="ml-64 min-h-screen flex flex-col">
<!-- Top Navigation Bar -->
<header class="bg-surface-container-lowest dark:bg-surface-container-lowest border-b border-outline-variant flex justify-between items-center w-full px-lg h-16 sticky top-0 z-40">
<div class="flex items-center gap-lg">
<span class="font-headline-md text-headline-md font-bold text-primary">AttendancePro</span>
<nav class="hidden md:flex gap-md">
<a class="text-secondary border-b-2 border-secondary pb-1 font-label-caps text-label-caps transition-all duration-100" href="#">Dashboard</a>
<a class="text-on-surface-variant font-label-caps text-label-caps hover:bg-surface-container-high transition-colors px-2" href="#">Reports</a>
<a class="text-on-surface-variant font-label-caps text-label-caps hover:bg-surface-container-high transition-colors px-2" href="#">Settings</a>
</nav>
</div>
<div class="flex items-center gap-md">
<div class="relative hidden lg:block">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]" data-icon="search">search</span>
<input class="bg-surface border border-outline-variant pl-10 pr-4 py-2 font-data-mono text-data-mono focus:ring-0 focus:border-secondary w-64 uppercase" placeholder="SEARCH RECORDS..." type="text"/>
</div>
<div class="flex items-center gap-sm">
<button class="w-10 h-10 flex items-center justify-center hover:bg-surface-container-high transition-colors">
<span class="material-symbols-outlined" data-icon="notifications">notifications</span>
</button>
<button class="w-10 h-10 flex items-center justify-center hover:bg-surface-container-high transition-colors">
<span class="material-symbols-outlined" data-icon="account_circle">account_circle</span>
</button>
</div>
</div>
</header>
<section class="p-lg flex-grow space-y-lg">
<!-- Page Heading & Date -->
<div class="flex justify-between items-end border-b border-outline-variant pb-md">
<div>
<p class="font-label-caps text-label-caps text-on-surface-variant mb-1">SYSTEM STATUS: OPERATIONAL</p>
<h2 class="font-display text-display text-primary leading-tight">Admin Dashboard</h2>
</div>
<div class="text-right">
<p class="font-data-mono text-data-mono text-on-surface-variant">UTC-05:00 / EASTERN</p>
<p class="font-headline-md text-headline-md text-primary" id="current-date">October 24, 2024</p>
</div>
</div>
<!-- Top Metrics 3-Column Layout -->
<div class="hairline-grid grid-cols-1 md:grid-cols-3">
<div class="p-md flex flex-col justify-between min-h-[140px]">
<div class="flex justify-between items-start">
<span class="font-label-caps text-label-caps text-on-surface-variant">TODAY'S ATTENDANCE</span>
<span class="material-symbols-outlined text-secondary" data-icon="trending_up">trending_up</span>
</div>
<div>
<div class="font-display text-[40px] text-primary">98.4%</div>
<div class="h-1 w-full bg-surface-container mt-2">
<div class="h-full bg-secondary" style="width: 98.4%"></div>
</div>
</div>
</div>
<div class="p-md flex flex-col justify-between min-h-[140px]">
<div class="flex justify-between items-start">
<span class="font-label-caps text-label-caps text-on-surface-variant">TOTAL ABSENCES</span>
<span class="material-symbols-outlined text-error" data-icon="person_off">person_off</span>
</div>
<div>
<div class="font-display text-[40px] text-primary">12</div>
<p class="font-body-md text-on-surface-variant mt-2">-4% FROM YESTERDAY</p>
</div>
</div>
<div class="p-md flex flex-col justify-between min-h-[140px]">
<div class="flex justify-between items-start">
<span class="font-label-caps text-label-caps text-on-surface-variant">FLAGGED TRUANCY</span>
<span class="material-symbols-outlined text-secondary" data-icon="flag" style="font-variation-settings: 'FILL' 1;">flag</span>
</div>
<div>
<div class="font-display text-[40px] text-secondary">2</div>
<p class="font-body-md text-on-surface-variant mt-2">REQUIRES IMMEDIATE ACTION</p>
</div>
</div>
</div>
<!-- Main Content Area: Classes Table -->
<div class="bg-surface-container-lowest border border-outline-variant">
<!-- Table Header Actions -->
<div class="flex justify-between items-center p-md border-b border-outline-variant">
<h3 class="font-headline-md text-headline-md text-primary">Active Class Enrollments</h3>
<div class="flex gap-sm">
<button class="px-md py-2 border border-outline-variant flex items-center gap-xs font-label-caps text-label-caps hover:bg-primary hover:text-on-primary transition-all duration-100">
<span class="material-symbols-outlined text-[18px]" data-icon="download">download</span>
                            EXPORT CSV
                        </button>
<button class="px-md py-2 bg-primary text-on-primary flex items-center gap-xs font-label-caps text-label-caps hover:bg-secondary transition-all duration-100">
<span class="material-symbols-outlined text-[18px]" data-icon="add">add</span>
                            ADD CLASS
                        </button>
</div>
</div>
<!-- High-Density Data Table -->
<div class="overflow-x-auto">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-surface hairline-grid grid-cols-6 items-center">
<th class="p-md font-label-caps text-label-caps text-on-surface-variant border-r border-outline-variant">CLASS ID</th>
<th class="p-md font-label-caps text-label-caps text-on-surface-variant border-r border-outline-variant">COURSE NAME</th>
<th class="p-md font-label-caps text-label-caps text-on-surface-variant border-r border-outline-variant">INSTRUCTOR</th>
<th class="p-md font-label-caps text-label-caps text-on-surface-variant border-r border-outline-variant">STATUS</th>
<th class="p-md font-label-caps text-label-caps text-on-surface-variant border-r border-outline-variant">ENROLLED</th>
<th class="p-md font-label-caps text-label-caps text-on-surface-variant">ACTIONS</th>
</tr>
</thead>
<tbody class="divide-y divide-outline-variant">
<!-- Row 1 -->
<tr class="hover:bg-surface transition-colors">
<td class="p-md font-data-mono text-data-mono border-r border-outline-variant">CS-101-A</td>
<td class="p-md font-body-md border-r border-outline-variant">Advanced Calculus II</td>
<td class="p-md font-body-md border-r border-outline-variant">Dr. Aris Thorne</td>
<td class="p-md border-r border-outline-variant">
<span class="border border-primary px-2 py-1 font-data-mono text-data-mono uppercase">Present</span>
</td>
<td class="p-md font-data-mono border-r border-outline-variant">32 / 32</td>
<td class="p-md">
<div class="flex gap-sm">
<button class="text-on-surface-variant hover:text-secondary"><span class="material-symbols-outlined" data-icon="visibility">visibility</span></button>
<button class="text-on-surface-variant hover:text-secondary"><span class="material-symbols-outlined" data-icon="edit">edit</span></button>
</div>
</td>
</tr>
<!-- Row 2 -->
<tr class="hover:bg-surface transition-colors">
<td class="p-md font-data-mono text-data-mono border-r border-outline-variant">BIO-402</td>
<td class="p-md font-body-md border-r border-outline-variant">Molecular Genetics</td>
<td class="p-md font-body-md border-r border-outline-variant">Prof. Elena Vance</td>
<td class="p-md border-r border-outline-variant">
<span class="bg-primary text-on-primary border border-primary px-2 py-1 font-data-mono text-data-mono uppercase">Absent</span>
</td>
<td class="p-md font-data-mono border-r border-outline-variant">28 / 30</td>
<td class="p-md">
<div class="flex gap-sm">
<button class="text-on-surface-variant hover:text-secondary"><span class="material-symbols-outlined" data-icon="visibility">visibility</span></button>
<button class="text-on-surface-variant hover:text-secondary"><span class="material-symbols-outlined" data-icon="edit">edit</span></button>
</div>
</td>
</tr>
<!-- Row 3 -->
<tr class="hover:bg-surface transition-colors">
<td class="p-md font-data-mono text-data-mono border-r border-outline-variant">HIS-210</td>
<td class="p-md font-body-md border-r border-outline-variant">Global Diplomacy</td>
<td class="p-md font-body-md border-r border-outline-variant">Marcus Aurelian</td>
<td class="p-md border-r border-outline-variant">
<span class="bg-secondary text-on-primary border border-secondary px-2 py-1 font-data-mono text-data-mono uppercase">Late</span>
</td>
<td class="p-md font-data-mono border-r border-outline-variant">45 / 45</td>
<td class="p-md">
<div class="flex gap-sm">
<button class="text-on-surface-variant hover:text-secondary"><span class="material-symbols-outlined" data-icon="visibility">visibility</span></button>
<button class="text-on-surface-variant hover:text-secondary"><span class="material-symbols-outlined" data-icon="edit">edit</span></button>
</div>
</td>
</tr>
</tbody>
</table>
</div>
</div>
<!-- Visual Insight Section: Bento Grid -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-md h-[400px]">
<div class="md:col-span-2 border border-outline-variant bg-surface-container-lowest relative overflow-hidden group">
<div class="absolute inset-0 opacity-10 bg-[radial-gradient(#0035c6_1px,transparent_1px)] [background-size:16px_16px]"></div>
<div class="relative p-md h-full flex flex-col">
<div class="flex justify-between items-start mb-md">
<h4 class="font-label-caps text-label-caps text-primary">ATTENDANCE TRENDS (7 DAYS)</h4>
<span class="material-symbols-outlined" data-icon="analytics">analytics</span>
</div>
<div class="flex-grow flex items-end gap-base">
<div class="flex-grow bg-surface-container border-t-2 border-secondary" style="height: 80%"></div>
<div class="flex-grow bg-surface-container border-t-2 border-secondary" style="height: 85%"></div>
<div class="flex-grow bg-surface-container border-t-2 border-secondary" style="height: 75%"></div>
<div class="flex-grow bg-surface-container border-t-2 border-secondary" style="height: 90%"></div>
<div class="flex-grow bg-surface-container border-t-2 border-secondary" style="height: 95%"></div>
<div class="flex-grow bg-surface-container border-t-2 border-secondary" style="height: 88%"></div>
<div class="flex-grow bg-primary border-t-2 border-secondary" style="height: 98%"></div>
</div>
<div class="flex justify-between mt-sm font-data-mono text-[10px] text-on-surface-variant uppercase">
<span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Today</span>
</div>
</div>
</div>
<div class="border border-outline-variant bg-tertiary-container text-on-tertiary p-md flex flex-col justify-center items-center text-center">
<span class="material-symbols-outlined text-[48px] mb-md" data-icon="security" style="font-variation-settings: 'FILL' 1;">security</span>
<h4 class="font-headline-md text-headline-md mb-xs">Terminal Security</h4>
<p class="font-body-md opacity-70 mb-md">Last integrity scan completed at 04:00 UTC. All nodes active.</p>
<button class="w-full border border-on-tertiary py-2 font-label-caps text-label-caps hover:bg-on-tertiary hover:text-tertiary-container transition-all duration-200">RUN RE-VALIDATION</button>
</div>
</div>
</section>
<!-- Footer -->
<footer class="fixed bottom-0 left-64 right-0 flex justify-between items-center px-lg py-sm z-40 bg-surface-container dark:bg-surface-container border-t border-outline-variant">
<span class="font-data-mono text-data-mono text-on-surface-variant">© 2024 Institutional Attendance Systems. Precision Grade Terminal.</span>
<div class="flex gap-lg">
<a class="font-data-mono text-data-mono text-on-surface-variant hover:text-primary transition-opacity duration-150" href="#">Privacy Policy</a>
<a class="font-data-mono text-data-mono text-on-surface-variant hover:text-primary transition-opacity duration-150" href="#">System Status</a>
<a class="font-data-mono text-data-mono text-on-surface-variant hover:text-primary transition-opacity duration-150" href="#">Data Export</a>
</div>
</footer>
</main>
<script>
        // Set dynamic date
        const dateEl = document.getElementById('current-date');
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        dateEl.textContent = new Date().toLocaleDateString('en-US', options);

        // Simple row highlight micro-interaction
        document.querySelectorAll('tbody tr').forEach(row => {
            row.addEventListener('click', () => {
                document.querySelectorAll('tbody tr').forEach(r => r.classList.remove('bg-surface-container-high'));
                row.classList.add('bg-surface-container-high');
            });
        });
    </script>
</body></html>
```
