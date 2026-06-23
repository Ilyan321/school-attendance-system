import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AttendancePro | Unified Access",
  description: "Institutional Attendance Systems. Precision Grade Terminal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-body-md text-on-surface bg-background">
        {children}
      </body>
    </html>
  );
}
