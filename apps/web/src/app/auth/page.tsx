"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChefHat,
  Mail,
  Lock,
  User,
  ArrowRight,
  ArrowLeft,
  Eye,
  EyeOff,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 550);
  };

  const handleQuickDemo = () => {
    setIsLoading(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 300);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#18181B] flex flex-col items-center justify-center p-4 sm:p-6 relative">
      {/* Subtle Top-Left Back Link */}
      <Link
        href="/"
        className="fixed top-5 left-5 btn-secondary px-3.5 py-2 text-xs z-50"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Home
      </Link>

      <div className="w-full max-w-md my-12">
        {/* Brand Header */}
        <div className="text-center mb-7">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-5">
            <div className="w-10 h-10 rounded-xl bg-teal-700 text-white flex items-center justify-center shadow-xs">
              <ChefHat className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight">Forage</span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900">
            {mode === "login" ? "Welcome back" : "Create your kitchen"}
          </h1>
          <p className="text-sm text-zinc-500 mt-1.5">
            {mode === "login"
              ? "Sign in to manage your fridge inventory and AI recipes."
              : "Start turning everyday leftovers into zero-waste meals."}
          </p>
        </div>

        {/* Auth Card */}
        <div className="surface-card p-6 sm:p-8 shadow-lg shadow-stone-900/[0.04]">
          {/* Segmented Toggle */}
          <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#F4F3EF] mb-6">
            <button
              type="button"
              onClick={() => setMode("login")}
              className={`py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                mode === "login"
                  ? "bg-white text-zinc-900 shadow-xs"
                  : "text-zinc-500 hover:text-zinc-900"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setMode("signup")}
              className={`py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                mode === "signup"
                  ? "bg-white text-zinc-900 shadow-xs"
                  : "text-zinc-500 hover:text-zinc-900"
              }`}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <AnimatePresence initial={false}>
              {mode === "signup" && (
                <motion.div
                  key="name-field"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="space-y-1.5 pb-1">
                    <label htmlFor="chef-name" className="block text-xs font-semibold text-zinc-700">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                      <input
                        id="chef-name"
                        required={mode === "signup"}
                        type="text"
                        placeholder="Alex Rivera"
                        className="input-field w-full pl-10"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-xs font-semibold text-zinc-700">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                <input
                  id="email"
                  required
                  type="email"
                  placeholder="chef@kitchen.com"
                  className="input-field w-full pl-10"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-xs font-semibold text-zinc-700">
                  Password
                </label>
                {mode === "login" && (
                  <button
                    type="button"
                    className="text-xs font-medium text-teal-700 hover:text-teal-800 cursor-pointer"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                <input
                  id="password"
                  required
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="input-field w-full pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-zinc-700 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full py-3 mt-1 text-sm"
            >
              {isLoading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  {mode === "login" ? "Sign In" : "Create Account"}
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E7E5E0]" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-3 text-xs font-medium text-zinc-400">or</span>
            </div>
          </div>

          <button
            type="button"
            disabled={isLoading}
            onClick={handleQuickDemo}
            className="btn-secondary w-full py-2.5 text-sm"
          >
            <Sparkles className="w-4 h-4 text-teal-700" />
            Continue as Guest
          </button>
        </div>

        <p className="mt-6 text-center text-xs text-zinc-500">
          Demo mode is active — use any email or continue as a guest.
        </p>
      </div>
    </div>
  );
}
