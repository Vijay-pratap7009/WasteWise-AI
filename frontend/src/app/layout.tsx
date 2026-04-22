import type { Metadata } from "next";
import "./globals.css";
import { AuthBootstrap } from "@/components/layout/auth-bootstrap";
import Navbar from "@/components/layout/navbar";

export const metadata: Metadata = {
  title: "SmartWaste AI — Intelligent Waste Tracking",
  description: "AI-Powered Smart Waste Live Tracking & Priority Management System",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-surface antialiased">
        <AuthBootstrap />
        <Navbar />
        <main className="pt-16">{children}</main>
      </body>
    </html>
  );
}
