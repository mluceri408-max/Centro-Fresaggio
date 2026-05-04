"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [form, setForm] = useState({ username: "", password: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: implementare autenticazione
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        backgroundImage: "url('/sfondo-login.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="w-full max-w-[340px] flex flex-col items-center gap-6">

        {/* Logo 1623×362px — scalato per larghezza, altezza proporzionale */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo-login.png"
          alt="GIS Centro Fresaggio"
          className="w-[300px] h-auto"
        />

        {/* Form */}
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">

          {/* Nome Utente */}
          <div className="flex flex-col items-center gap-1.5">
            <label htmlFor="username" className="text-white text-sm font-normal">
              Nome Utente
            </label>
            <input
              id="username"
              name="username"
              type="text"
              value={form.username}
              onChange={handleChange}
              autoComplete="username"
              required
              className="w-full h-10 rounded-full bg-white px-4 text-sm text-gray-900 outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col items-center gap-1.5">
            <label htmlFor="password" className="text-white text-sm font-normal">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              autoComplete="current-password"
              required
              className="w-full h-10 rounded-full bg-white px-4 text-sm text-gray-900 outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
            />
          </div>

          {/* ACCEDI */}
          <button
            type="submit"
            className="w-full h-10 rounded-full font-bold text-sm uppercase tracking-widest text-white mt-1 transition-opacity hover:opacity-90 active:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
            style={{ backgroundColor: "#00b4d8" }}
          >
            Accedi
          </button>
        </form>

        {/* Links */}
        <div className="flex flex-col items-center gap-2 text-sm text-white">
          <p>
            Non hai un account?{" "}
            <Link
              href="/contatti"
              className="underline underline-offset-2 hover:opacity-80 transition-opacity"
            >
              Registrati ora!
            </Link>
          </p>
          <p>
            Hai dimenticato la password?{" "}
            <Link
              href="/contatti"
              className="underline underline-offset-2 hover:opacity-80 transition-opacity"
            >
              Clicca qui
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}
