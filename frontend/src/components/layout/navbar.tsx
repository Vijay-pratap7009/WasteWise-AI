"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useAppStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Recycle, Menu, X, LogOut, Upload, LayoutDashboard } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const { user, logout } = useAppStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = user
    ? [
        { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
        { href: "/upload", label: "Report Waste", icon: Upload },
      ]
    : [];

  const closeMobileMenu = () => setMobileOpen(false);
  const handleLogout = () => {
    logout();
    closeMobileMenu();
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-white/5 rounded-none px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
            <Recycle className="w-5 h-5 text-primary" />
          </div>
          <span className="text-lg font-bold gradient-text">SmartWaste AI</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <Button
                variant={pathname === link.href ? "secondary" : "ghost"}
                size="sm"
                className="gap-2"
              >
                <link.icon className="w-4 h-4" />
                {link.label}
              </Button>
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2">
          {user ? (
            <>
              <span className="text-sm text-slate-400">
                {user.name}
              </span>
              <Button variant="ghost" size="sm" onClick={logout} className="gap-2">
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link href="/auth">
                <Button variant="ghost" size="sm">Sign In</Button>
              </Link>
              <Link href="/auth?mode=register">
                <Button size="sm">Get Started</Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden pb-4 border-t border-white/5 mt-2 pt-4 space-y-2">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={closeMobileMenu}>
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-surface-light text-white">
                <link.icon className="w-4 h-4" />
                {link.label}
              </div>
            </Link>
          ))}
          {user ? (
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-surface-light text-white w-full"
              type="button"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          ) : (
            <Link href="/auth" onClick={closeMobileMenu}>
              <Button className="w-full">Sign In</Button>
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
