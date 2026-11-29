"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Layers,
  Sparkles,
  Sliders,
  FolderDot,
  FileCode2,
  ExternalLink,
  LogOut,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";

interface SidebarProps {
  className?: string;
  totalProjectsCount?: number;
}

export function Sidebar({ className, totalProjectsCount = 5 }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isLoadingUser, setIsLoadingUser] = useState(true);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();

    async function loadUser() {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (user?.email) {
          setUserEmail(user.email);
        }
      } catch (err) {
        console.error("Failed to load user session", err);
      } finally {
        setIsLoadingUser(false);
      }
    }

    loadUser();

    // Subscribe to auth state updates (sign in, sign out, token refresh)
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user?.email ?? null);
      setIsLoadingUser(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleSignOut = async () => {
    setIsLoggingOut(true);
    setLogoutError(null);

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signOut();

      if (error) {
        setLogoutError("Failed to sign out. Please retry.");
        setIsLoggingOut(false);
        return;
      }

      // Refresh server context and redirect to login
      router.refresh();
      router.push("/login");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Error signing out.";
      setLogoutError(msg);
      setIsLoggingOut(false);
    }
  };

  const navItems = [
    {
      label: "Overview",
      href: "/dashboard",
      icon: LayoutDashboard,
      badge: totalProjectsCount.toString(),
    },
    {
      label: "Design Tokens",
      href: "/dashboard?tab=tokens",
      icon: Layers,
    },
    {
      label: "AI Concept Studio",
      href: "/studio",
      icon: Sparkles,
      accent: true,
    },
    {
      label: "Specifications",
      href: "/dashboard?tab=specs",
      icon: Sliders,
    },
  ];

  return (
    <aside
      className={cn(
        "w-64 border-r border-charcoal-200 bg-warm-50 flex flex-col justify-between p-5 min-h-screen",
        className
      )}
    >
      {/* Brand Header */}
      <div className="space-y-6">
        <Link
          href="/"
          className="flex items-center space-x-2.5 group transition-transform active:scale-95"
        >
          <span className="h-7 w-7 rounded-md bg-brand-orange flex items-center justify-center text-white font-mono font-bold text-xs tracking-tighter shadow-sm">
            F
          </span>
          <div className="flex flex-col">
            <span className="font-semibold text-charcoal-900 text-sm tracking-tight group-hover:text-brand-orange transition-colors">
              FORMAS <span className="font-normal text-charcoal-500">/ Studio</span>
            </span>
            <span className="text-[10px] font-mono text-charcoal-500 uppercase tracking-widest">
              Executive Suite
            </span>
          </div>
        </Link>

        {/* Primary Navigation */}
        <div className="space-y-1">
          <div className="px-2 pb-1.5 text-[10px] font-mono uppercase tracking-wider text-charcoal-400">
            Workspace
          </div>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "flex items-center justify-between px-2.5 py-2 rounded-md text-xs font-medium transition-colors group",
                    isActive
                      ? "bg-charcoal-900 text-warm-50 shadow-subtle"
                      : "text-charcoal-700 hover:bg-warm-100 hover:text-charcoal-950"
                  )}
                >
                  <div className="flex items-center space-x-2.5">
                    <Icon
                      className={cn(
                        "w-4 h-4",
                        isActive
                          ? "text-brand-orange"
                          : item.accent
                          ? "text-brand-orange"
                          : "text-charcoal-500 group-hover:text-charcoal-800"
                      )}
                    />
                    <span>{item.label}</span>
                  </div>

                  {item.badge && (
                    <span
                      className={cn(
                        "px-1.5 py-0.2 rounded text-[10px] font-mono",
                        isActive
                          ? "bg-charcoal-800 text-warm-200"
                          : "bg-warm-200 text-charcoal-600"
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Domain Folders */}
        <div className="space-y-1 pt-2">
          <div className="px-2 pb-1.5 text-[10px] font-mono uppercase tracking-wider text-charcoal-400">
            Client Domains
          </div>
          <div className="space-y-0.5 text-xs text-charcoal-600 font-mono">
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded hover:bg-warm-100 cursor-default">
              <FolderDot className="w-3.5 h-3.5 text-charcoal-400" />
              <span className="truncate">FinTech & Trading</span>
            </div>
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded hover:bg-warm-100 cursor-default">
              <FolderDot className="w-3.5 h-3.5 text-charcoal-400" />
              <span className="truncate">Spatial Audio Tech</span>
            </div>
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded hover:bg-warm-100 cursor-default">
              <FolderDot className="w-3.5 h-3.5 text-charcoal-400" />
              <span className="truncate">Circular Materials</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Area: User Identity, Sign Out & Meta */}
      <div className="pt-4 border-t border-charcoal-200 space-y-3">
        {/* User Identity & Logout Card */}
        {isLoadingUser ? (
          <div className="rounded-lg bg-warm-white p-2.5 border border-charcoal-200 shadow-subtle space-y-2 animate-pulse">
            <div className="flex items-center justify-between">
              <div className="h-2.5 w-16 bg-warm-200 rounded" />
              <div className="w-1.5 h-1.5 rounded-full bg-warm-300" />
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-warm-200" />
              <div className="h-3 w-28 bg-warm-200 rounded" />
            </div>
          </div>
        ) : userEmail ? (
          <div className="rounded-lg bg-warm-white p-2.5 border border-charcoal-200 shadow-subtle space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-wider text-charcoal-400">
                Active Session
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            </div>

            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 rounded bg-charcoal-900 text-warm-50 flex items-center justify-center text-[10px] font-mono font-medium flex-shrink-0">
                {userEmail.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-charcoal-900 truncate" title={userEmail}>
                  {userEmail}
                </p>
              </div>
            </div>

            <button
              onClick={handleSignOut}
              disabled={isLoggingOut}
              className="w-full inline-flex items-center justify-between px-2 py-1.5 rounded text-xs font-medium text-charcoal-600 hover:text-charcoal-950 hover:bg-warm-100 transition-colors disabled:opacity-60"
            >
              <span className="flex items-center gap-1.5">
                {isLoggingOut ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-charcoal-500" />
                ) : (
                  <LogOut className="w-3.5 h-3.5 text-charcoal-500" />
                )}
                <span>{isLoggingOut ? "Signing out..." : "Sign Out"}</span>
              </span>
              <span className="text-[10px] font-mono text-charcoal-400">ESC</span>
            </button>

            {logoutError && (
              <p className="text-[10px] text-red-600 leading-tight">
                {logoutError}
              </p>
            )}
          </div>
        ) : null}

        {/* Existing Project Info Box */}
        <div className="rounded-lg bg-warm-100 p-3 border border-charcoal-200 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-medium text-charcoal-800">
            <span className="flex items-center gap-1.5">
              <FileCode2 className="w-3.5 h-3.5 text-brand-orange" />
              <span>Independent Project</span>
            </span>
            <span className="text-[10px] font-mono text-brand-orange">PORTFOLIO</span>
          </div>
          <p className="text-[11px] text-charcoal-600 leading-relaxed font-sans">
            Independent AI design system &amp; generative workspace prototype.
          </p>
        </div>

        <Link
          href="/"
          className="flex items-center justify-between text-[11px] text-charcoal-500 hover:text-charcoal-900 px-1 transition-colors"
        >
          <span>Landing Overview</span>
          <ExternalLink className="w-3 h-3" />
        </Link>
      </div>
    </aside>
  );
}
