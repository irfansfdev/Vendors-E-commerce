"use client";

import { useState } from "react";
import { ShieldCheck, ShoppingBag, Store } from "lucide-react";
import { loginAction, signupAction } from "@/app/auth/actions";
import { AuthForm } from "@/components/auth/auth-form";

type AuthMode = "login" | "signup";

export function AuthPortal({
  initialMode,
  next,
  queryError,
}: {
  initialMode: AuthMode;
  next: string;
  queryError?: string;
}) {
  const [mode, setMode] = useState(initialMode);
  const isLogin = mode === "login";

  return (
    <main className="relative grid min-h-[720px] place-items-center overflow-hidden px-4 py-12 sm:px-6">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 top-12 size-80 rounded-full bg-orange-200/30 blur-3xl dark:bg-orange-500/10" />
        <div className="absolute -right-32 bottom-0 size-96 rounded-full bg-amber-100/70 blur-3xl dark:bg-amber-500/5" />
      </div>
      <section className="surface relative w-full max-w-[480px] rounded-[28px] border border-slate-200/80 bg-white/95 p-6 shadow-2xl shadow-slate-950/10 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/95 sm:p-10">
        <div className="mb-8 flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-2xl bg-orange-500 text-white shadow-lg shadow-orange-500/20">
            <ShoppingBag className="size-5" />
          </span>
          <div>
            <p className="font-black tracking-tight">BabulShop</p>
            <p className="text-[11px] text-slate-500">Independent shops, all in one place</p>
          </div>
          <Store className="ml-auto size-5 text-orange-500" />
        </div>

        <div className="mb-7 grid grid-cols-2 rounded-xl bg-slate-100 p-1 dark:bg-white/[.06]" role="group" aria-label="Choose authentication">
          <button
            type="button"
            onClick={() => setMode("login")}
            aria-pressed={isLogin}
            className={`rounded-lg px-3 py-2.5 text-sm font-bold transition-all duration-300 ${isLogin ? "bg-orange-500 text-white shadow-md shadow-orange-500/20" : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"}`}
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={() => setMode("signup")}
            aria-pressed={!isLogin}
            className={`rounded-lg px-3 py-2.5 text-sm font-bold transition-all duration-300 ${!isLogin ? "bg-orange-500 text-white shadow-md shadow-orange-500/20" : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"}`}
          >
            Create account
          </button>
        </div>

        <div key={mode} className="auth-form-transition">
          <p className="text-[11px] font-black uppercase tracking-[.18em] text-orange-500">
            {isLogin ? "Welcome back" : "Join the marketplace"}
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-[-.055em] sm:text-4xl">
            {isLogin ? "Sign in to BabulShop" : "Create your account"}
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            {isLogin
              ? "Access your orders, saved items, and favorite independent shops."
              : "Checkout faster, track every seller shipment, and save the things you love."}
          </p>
          <div className="mt-7">
            <AuthForm
              key={mode}
              mode={mode}
              action={isLogin ? loginAction : signupAction}
              next={next}
              queryError={isLogin ? queryError : undefined}
              onModeChange={() => setMode(isLogin ? "signup" : "login")}
            />
          </div>
        </div>

        <p className="mt-7 flex items-center justify-center gap-1.5 text-[10px] font-medium text-slate-400">
          <ShieldCheck className="size-3.5 text-emerald-500" />
          Secure sign in. Your account details stay protected.
        </p>
      </section>
    </main>
  );
}
