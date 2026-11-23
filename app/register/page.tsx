"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Lock,
  Mail,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Loader2,
  MailCheck,
  ShieldCheck,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

/**
 * Validates the redirect target to prevent open-redirect vulnerabilities.
 */
function sanitizeRedirectUrl(target: string | null): string {
  if (!target || typeof target !== "string") return "/dashboard";
  if (!target.startsWith("/") || target.startsWith("//") || target.includes("\\")) {
    return "/dashboard";
  }
  return target;
}

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const nextParam = sanitizeRedirectUrl(searchParams.get("next"));

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSuccessDirect, setIsSuccessDirect] = useState(false);
  const [confirmationRequiredEmail, setConfirmationRequiredEmail] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    // Form input validation
    const cleanEmail = email.trim();
    if (!cleanEmail) {
      setErrorMessage("Please enter your email address.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (!password) {
      setErrorMessage("Please create a password.");
      return;
    }

    if (password.length < 6) {
      setErrorMessage("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match. Please re-enter.");
      return;
    }

    setIsLoading(true);

    try {
      const supabase = createClient();
      const redirectUrl =
        typeof window !== "undefined"
          ? `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextParam)}`
          : undefined;

      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          emailRedirectTo: redirectUrl,
        },
      });

      if (error) {
        if (error.message.toLowerCase().includes("user already registered")) {
          setErrorMessage("An account with this email already exists. Please sign in instead.");
        } else {
          setErrorMessage(error.message);
        }
        setIsLoading(false);
        return;
      }

      // Check whether an active session was created immediately (email confirmation disabled)
      if (data?.session) {
        setIsSuccessDirect(true);
        router.refresh();
        router.push(nextParam);
      } else if (data?.user) {
        // Email confirmation is required by Supabase project
        setConfirmationRequiredEmail(cleanEmail);
        setIsLoading(false);
      } else {
        setIsLoading(false);
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "An unexpected error occurred during registration.";
      setErrorMessage(msg);
      setIsLoading(false);
    }
  };

  // If email confirmation is required, render the verification guidance panel
  if (confirmationRequiredEmail) {
    return (
      <div className="w-full max-w-md mx-auto">
        <div className="rounded-xl border border-charcoal-200 bg-warm-white p-7 shadow-card space-y-6 text-center">
          <div className="mx-auto w-12 h-12 rounded-full bg-brand-orange-soft border border-brand-orange-border flex items-center justify-center">
            <MailCheck className="w-6 h-6 text-brand-orange" />
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-charcoal-400">
              Verification Required
            </span>
            <h1 className="text-xl font-medium tracking-tight text-charcoal-950">
              Check your inbox
            </h1>
            <p className="text-xs text-charcoal-600 leading-relaxed max-w-sm mx-auto">
              We have dispatched a verification link to{" "}
              <strong className="text-charcoal-900 font-medium font-mono">
                {confirmationRequiredEmail}
              </strong>
              . Click the link in the email to activate your account and proceed to the workspace.
            </p>
          </div>

          <div className="p-3.5 rounded-lg bg-warm-50 border border-charcoal-200 text-left space-y-1.5">
            <div className="text-[11px] font-medium text-charcoal-800 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-orange" />
              <span>Next steps</span>
            </div>
            <p className="text-[11px] text-charcoal-600 leading-normal">
              Once verified, you will be automatically redirected to your studio dashboard. You can also sign in directly once confirmed.
            </p>
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <Link
              href={`/login${nextParam !== "/dashboard" ? `?next=${encodeURIComponent(nextParam)}` : ""}`}
              className="w-full inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-md text-xs font-medium bg-charcoal-950 text-warm-50 hover:bg-charcoal-800 transition-all shadow-subtle hover:shadow-card"
            >
              <span>Proceed to Sign in</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-xs text-charcoal-500 hover:text-charcoal-900 transition-colors"
          >
            ← Return to Landing Overview
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Editorial Card */}
      <div className="rounded-xl border border-charcoal-200 bg-warm-white p-7 shadow-card space-y-6">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-charcoal-400">
              Authentication / Register
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-warm-100 text-charcoal-600 border border-charcoal-200">
              Supabase Auth
            </span>
          </div>
          <h1 className="text-xl font-medium tracking-tight text-charcoal-950">
            Create your FORMAS account
          </h1>
          <p className="text-xs text-charcoal-600 leading-relaxed">
            Establish your workspace credentials to design structured UI components and orchestrate AI design tokens.
          </p>
        </div>

        {/* Error notification banner */}
        {errorMessage && (
          <div className="flex items-start gap-2.5 p-3 rounded-md bg-red-50 border border-red-200 text-xs text-red-700 animate-in fade-in duration-150">
            <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="leading-snug">{errorMessage}</div>
          </div>
        )}

        {/* Direct login success notification banner */}
        {isSuccessDirect && (
          <div className="flex items-start gap-2.5 p-3 rounded-md bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 animate-in fade-in duration-150">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div className="leading-snug">
              Account created successfully. Loading workspace...
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email field */}
          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="block text-xs font-medium text-charcoal-800"
            >
              Email address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-charcoal-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading || isSuccessDirect}
                placeholder="architect@formas.ai"
                className="w-full pl-9 pr-3 py-2 text-xs rounded-md border border-charcoal-200 bg-warm-white text-charcoal-900 placeholder:text-charcoal-400 focus:outline-none focus:ring-1 focus:ring-charcoal-900 focus:border-charcoal-900 disabled:opacity-60 transition-colors"
              />
            </div>
          </div>

          {/* Password field */}
          <div className="space-y-1.5">
            <label
              htmlFor="password"
              className="block text-xs font-medium text-charcoal-800"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-charcoal-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading || isSuccessDirect}
                placeholder="Minimum 6 characters"
                className="w-full pl-9 pr-3 py-2 text-xs rounded-md border border-charcoal-200 bg-warm-white text-charcoal-900 placeholder:text-charcoal-400 focus:outline-none focus:ring-1 focus:ring-charcoal-900 focus:border-charcoal-900 disabled:opacity-60 transition-colors"
              />
            </div>
          </div>

          {/* Confirm Password field */}
          <div className="space-y-1.5">
            <label
              htmlFor="confirmPassword"
              className="block text-xs font-medium text-charcoal-800"
            >
              Confirm password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-charcoal-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={isLoading || isSuccessDirect}
                placeholder="Re-enter your password"
                className="w-full pl-9 pr-3 py-2 text-xs rounded-md border border-charcoal-200 bg-warm-white text-charcoal-900 placeholder:text-charcoal-400 focus:outline-none focus:ring-1 focus:ring-charcoal-900 focus:border-charcoal-900 disabled:opacity-60 transition-colors"
              />
            </div>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={isLoading || isSuccessDirect}
            className="w-full inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-md text-xs font-medium bg-charcoal-950 text-warm-50 hover:bg-charcoal-800 focus:outline-none focus:ring-2 focus:ring-charcoal-900 focus:ring-offset-1 disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-subtle hover:shadow-card active:scale-[0.99] mt-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Creating account...</span>
              </>
            ) : isSuccessDirect ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Entering Workspace...</span>
              </>
            ) : (
              <>
                <span>Create account</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </form>

        {/* Card Footer / Toggle to Login */}
        <div className="pt-4 border-t border-charcoal-100 flex items-center justify-between text-xs">
          <span className="text-charcoal-500">Already have an account?</span>
          <Link
            href={`/login${nextParam !== "/dashboard" ? `?next=${encodeURIComponent(nextParam)}` : ""}`}
            className="font-medium text-charcoal-900 hover:text-brand-orange transition-colors inline-flex items-center gap-1"
          >
            <span>Sign in</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* Meta Footer */}
      <div className="mt-6 text-center">
        <Link
          href="/"
          className="text-xs text-charcoal-500 hover:text-charcoal-900 transition-colors"
        >
          ← Return to Landing Overview
        </Link>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-warm-50 text-charcoal-900 flex flex-col justify-between selection:bg-brand-orange-soft selection:text-brand-orange">
      {/* Editorial Minimalist Top Navigation */}
      <header className="border-b border-charcoal-100 bg-warm-50/80 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center space-x-3 group transition-transform active:scale-95"
          >
            <span className="h-6 w-6 rounded bg-brand-orange flex items-center justify-center text-white font-mono font-bold text-xs tracking-tighter shadow-sm">
              F
            </span>
            <span className="font-semibold text-charcoal-900 text-sm tracking-tight group-hover:text-brand-orange transition-colors">
              FORMAS <span className="text-charcoal-500 font-normal">/ Studio Workspace</span>
            </span>
          </Link>

          <div className="flex items-center space-x-4">
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono bg-warm-200 text-charcoal-700 border border-charcoal-300">
              Registration
            </span>
          </div>
        </div>
      </header>

      {/* Form Container */}
      <main className="flex-1 max-w-6xl mx-auto px-6 py-12 md:py-20 flex flex-col justify-center items-center w-full">
        <Suspense
          fallback={
            <div className="w-full max-w-md mx-auto p-12 text-center text-xs text-charcoal-500 flex flex-col items-center gap-3">
              <Loader2 className="w-5 h-5 animate-spin text-charcoal-400" />
              <span>Loading registration portal...</span>
            </div>
          }
        >
          <RegisterForm />
        </Suspense>
      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-charcoal-100 py-6 text-center text-xs text-charcoal-400 font-mono">
        FORMAS.AI · Architectural Design &amp; Technology Platform
      </footer>
    </div>
  );
}
