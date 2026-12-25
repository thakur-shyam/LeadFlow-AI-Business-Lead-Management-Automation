"use client";

import { useState, type FormEvent } from "react";
import { Sparkles, Zap, Mail, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  loginUser,
  registerUser,
  setToken,
  type AuthUser,
} from "@/lib/api";

interface AuthCardProps {
  onAuthenticated: (user: AuthUser) => void;
}

export function AuthCard({ onAuthenticated }: AuthCardProps) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response =
        mode === "register"
          ? await registerUser(name.trim(), email.trim(), password)
          : await loginUser(email.trim(), password);

      setToken(response.access_token);
      onAuthenticated(response.user);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Authentication failed."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f6f8fc] p-6">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-200/50 via-violet-200/40 to-sky-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 right-1/4 h-[380px] w-[520px] rounded-full bg-gradient-to-tr from-emerald-100/40 to-indigo-100/40 blur-3xl" />

      <div className="relative z-10 w-full max-w-md space-y-6">
        <div className="flex flex-col items-center text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30">
            <Sparkles className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            LeadFlow AI
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            AI-powered B2B lead management &amp; outreach automation
          </p>
        </div>

        <Card className="border-slate-200/80 shadow-xl shadow-slate-900/5">
          <CardHeader className="pb-4 text-center">
            <CardTitle className="text-xl">
              {mode === "login" ? "Welcome back" : "Create your account"}
            </CardTitle>
            <CardDescription>
              {mode === "login"
                ? "Sign in to access your pipeline and AI tools."
                : "Register a new workspace account in seconds."}
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700">
                  {error}
                </div>
              )}

              {mode === "register" && (
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700" htmlFor="auth-name">
                    Full Name
                  </label>
                  <Input
                    id="auth-name"
                    placeholder="e.g. Chinmay Bhatt"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700" htmlFor="auth-email">
                  Email
                </label>
                <Input
                  id="auth-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700" htmlFor="auth-password">
                  Password
                </label>
                <Input
                  id="auth-password"
                  type="password"
                  placeholder={mode === "register" ? "At least 6 characters" : "••••••••"}
                  minLength={mode === "register" ? 6 : 1}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <Button type="submit" className="h-10 w-full" disabled={loading}>
                {loading
                  ? "Please wait..."
                  : mode === "login"
                  ? "Sign In"
                  : "Create Account"}
              </Button>
            </form>

            <p className="mt-5 text-center text-sm text-slate-500">
              {mode === "login" ? "Don't have an account? " : "Already have an account? "}
              <button
                type="button"
                onClick={() => {
                  setMode(mode === "login" ? "register" : "login");
                  setError("");
                }}
                className="font-semibold text-indigo-600 underline-offset-4 hover:text-indigo-500 hover:underline cursor-pointer"
              >
                {mode === "login" ? "Create one" : "Sign in"}
              </button>
            </p>
          </CardContent>
        </Card>

        <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/80 px-3 py-1 shadow-2xs">
            <Zap className="h-3.5 w-3.5 text-indigo-500" />
            Gemini AI Insights
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/80 px-3 py-1 shadow-2xs">
            <Mail className="h-3.5 w-3.5 text-violet-500" />
            Gmail &amp; Resend
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/80 px-3 py-1 shadow-2xs">
            <BarChart3 className="h-3.5 w-3.5 text-emerald-500" />
            Live Analytics
          </span>
        </div>
      </div>
    </main>
  );
}
