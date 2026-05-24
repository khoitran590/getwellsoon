"use client";

import { FormEvent, useState } from "react";

const PASSWORD = "ilovekhoi";

export default function Home() {
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (password === PASSWORD) {
      setError("");
      setUnlocked(true);
      return;
    }

    setError("Wrong password. Try again!");
    setPassword("");
  }

  if (unlocked) {
    return (
      <div className="flex min-h-full flex-1 items-center justify-center bg-gradient-to-br from-sky-100 via-rose-50 to-pink-100 px-4">
        <div className="flex flex-col items-center gap-6 animate-fade-in">
          <h1 className="text-3xl font-semibold text-rose-500 sm:text-4xl">
            Get Well Soon! 💕
          </h1>
          <div className="overflow-hidden rounded-3xl shadow-2xl ring-4 ring-white/80">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/get-well-soon.gif"
              alt="Get well soon — sending hugs"
              className="max-h-[70vh] w-auto max-w-full object-contain"
            />
          </div>
          <p className="text-center text-lg text-slate-600">
            Sending you lots of love and hugs
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-full flex-1 items-center justify-center bg-gradient-to-br from-rose-100 via-pink-50 to-sky-100 px-4">
      <div className="w-full max-w-md animate-fade-in">
        <div className="rounded-3xl bg-white/80 p-8 shadow-xl backdrop-blur-sm ring-1 ring-rose-100">
          <div className="mb-8 text-center">
            <span className="text-5xl">🔐</span>
            <h1 className="mt-4 text-2xl font-semibold text-slate-800">
              Enter the secret password
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Something special is waiting for you
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <label htmlFor="password" className="sr-only">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError("");
              }}
              placeholder="Password"
              autoFocus
              className="w-full rounded-xl border border-rose-200 bg-white px-4 py-3 text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-200"
            />

            {error && (
              <p className="text-center text-sm text-rose-500" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-2 w-full rounded-xl bg-gradient-to-r from-rose-400 to-pink-500 px-4 py-3 font-medium text-white shadow-md transition hover:from-rose-500 hover:to-pink-600 hover:shadow-lg active:scale-[0.98]"
            >
              Unlock
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
