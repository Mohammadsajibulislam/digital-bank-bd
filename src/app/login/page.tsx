"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import {
  FiAlertCircle,
  FiArrowRight,
  FiBriefcase,
  FiEye,
  FiEyeOff,
  FiLoader,
  FiLock,
  FiMail,
  FiShield,
  FiUser,
} from "react-icons/fi";
import ThemeToggle from "@/components/ui/theme-toggle";
import "./login.css";

const DEMO_ACCOUNTS = [
  {
    label: "Admin",
    email: "admin@digitalbank.com",
    password: "Admin@123",
    icon: FiShield,
    iconTone:
      "bg-blue-50 text-blue-700 ring-blue-100 dark:bg-blue-500/10 dark:text-blue-300 dark:ring-blue-400/20",
  },
  {
    label: "Bank Staff",
    email: "staff@digitalbank.com",
    password: "Staff@123",
    icon: FiBriefcase,
    iconTone:
      "bg-cyan-50 text-cyan-700 ring-cyan-100 dark:bg-cyan-500/10 dark:text-cyan-300 dark:ring-cyan-400/20",
  },
  {
    label: "Customer",
    email: "customer@digitalbank.com",
    password: "Customer@123",
    icon: FiUser,
    iconTone:
      "bg-emerald-50 text-emerald-700 ring-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-400/20",
  },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const selectedDemo =
    DEMO_ACCOUNTS.find(
      (account) => account.email === email && account.password === password
    )?.label ?? null;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;

    setError("");
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid email or password");
        return;
      }

      // "/" e gele proxy.ts role onujayi dashboard-e pathiye dibe
      router.replace("/");
      router.refresh();
    } catch {
      setError("Unable to sign in right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-page">
      <div className="login-background" aria-hidden="true" />
      <div className="login-overlay" aria-hidden="true" />

      <div className="absolute right-3 top-3 z-30 sm:right-6 sm:top-6">
        <ThemeToggle className="!rounded-full border border-white/25 !bg-white/10 !p-2.5 !text-white shadow-lg shadow-[#020d24]/25 backdrop-blur-md transition hover:!bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70" />
      </div>

      <div className="login-content">
        <div className="login-card-wrap">
          <div className="login-logo-stage">
            <span className="login-logo-halo" aria-hidden="true" />
            <span className="login-logo-ring" aria-hidden="true" />
            <span className="login-logo-ring-delayed" aria-hidden="true" />
            <div className="login-logo-float">
              <Image
                src="/form-logo.png"
                alt="Digital Bank BD"
                width={1263}
                height={1245}
                priority
                sizes="108px"
                className="login-logo-image"
              />
            </div>
          </div>

          <section className="login-card" aria-labelledby="login-heading">
            <div className="text-center">
              <h1
                id="login-heading"
                className="text-[1.7rem] font-semibold tracking-[-0.03em] text-[#0b2244] sm:text-[1.85rem] dark:text-white"
              >
                Welcome Back!
              </h1>
              <p className="mt-1.5 text-sm leading-6 text-[#687b99] dark:text-[#a3b3ca]">
                Sign in to your Digital Bank account.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6">
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-[13px] font-semibold text-[#22385c] dark:text-[#dbe6f6]"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <FiMail
                      aria-hidden="true"
                      className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#7b8db0] dark:text-[#8095b5]"
                    />
                    <input
                      id="email"
                      type="email"
                      required
                      autoComplete="email"
                      autoCapitalize="none"
                      spellCheck={false}
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? "login-error" : undefined}
                      className="login-input"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="mb-2 block text-[13px] font-semibold text-[#22385c] dark:text-[#dbe6f6]"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <FiLock
                      aria-hidden="true"
                      className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#7b8db0] dark:text-[#8095b5]"
                    />
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      required
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? "login-error" : undefined}
                      className="login-input login-input-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((visible) => !visible)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      aria-pressed={showPassword}
                      title={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#7186a6] transition-colors hover:bg-[#eef4ff] hover:text-[#1d4ed8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 dark:text-[#8fa3c0] dark:hover:bg-white/10 dark:hover:text-[#7dd3fc]"
                    >
                      {showPassword ? (
                        <FiEyeOff aria-hidden="true" className="h-[18px] w-[18px]" />
                      ) : (
                        <FiEye aria-hidden="true" className="h-[18px] w-[18px]" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <p className="mt-3.5 flex items-center gap-1.5 text-[11px] font-medium text-[#8294b0] dark:text-[#8294b0]">
                <FiShield
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-[#2563eb]/70 dark:text-[#38bdf8]/80"
                />
                Secure session with automatic sign-out after 30 minutes
              </p>

              {error && (
                <div
                  id="login-error"
                  role="alert"
                  className="mt-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700 dark:border-rose-400/20 dark:bg-rose-500/10 dark:text-rose-300"
                >
                  <FiAlertCircle
                    aria-hidden="true"
                    className="mt-px h-3.5 w-3.5 shrink-0"
                  />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                aria-busy={loading}
                className="login-submit group mt-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0b1730]"
              >
                {loading ? (
                  <>
                    <FiLoader
                      aria-hidden="true"
                      className="h-4 w-4 animate-spin"
                    />
                    <span>Signing In...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <FiArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </>
                )}
              </button>
            </form>

            <div className="mt-7 border-t border-[#e5edf7] pt-5 dark:border-white/10">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7a8bad] dark:text-[#8fa3c0]">
                  Demo Accounts
                </p>
                <span className="text-[10px] font-medium text-[#9aabc2] dark:text-[#7186a6]">
                  Tap to auto-fill
                </span>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2">
                {DEMO_ACCOUNTS.map((account) => {
                  const Icon = account.icon;
                  const isSelected = selectedDemo === account.label;

                  return (
                    <button
                      key={account.label}
                      type="button"
                      disabled={loading}
                      onClick={() => {
                        setEmail(account.email);
                        setPassword(account.password);
                        setError("");
                      }}
                      title={`Use ${account.label} demo account`}
                      className={`login-demo ${
                        isSelected ? "login-demo-active" : ""
                      } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0b1730]`}
                    >
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-lg ring-1 ring-inset ${account.iconTone}`}
                      >
                        <Icon aria-hidden="true" className="h-4 w-4" />
                      </span>
                      <span className="text-[11px] font-semibold leading-none text-[#334a6b] dark:text-[#d6e2f3]">
                        {account.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="mt-5 text-center text-[11px] text-[#8a9ab6] dark:text-[#8094b2]">
              Built by{" "}
              <a
                href="https://mohammadsajibulislam.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#2563eb] underline-offset-2 transition-colors hover:text-[#0891b2] hover:underline dark:text-[#7dd3fc] dark:hover:text-[#a5f3fc]"
              >
                Mohammad Sajibul Islam
              </a>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
