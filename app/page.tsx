"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const [username, setUsername] = useState("");
  const router = useRouter();

  const handleJoin = () => {
    const name = username.trim() === "" ? "Guest" : username.trim();
    const meetingId = process.env.NEXT_PUBLIC_CALL_ID;
    router.push(`/meeting/${meetingId}?name=${encodeURIComponent(name)}`);
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-slate-950 p-6 font-sans antialiased overflow-hidden">
      <div className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none z-0" />

      <div className="relative z-10 w-full max-w-xs px-6 py-10 rounded-2xl bg-slate-900/40 backdrop-blur-xl border border-slate-800/80 shadow-2xl">
        <div className="space-y-8">
          <div className="text-center">
            <h2 className="text-lg font-light text-slate-200 tracking-tight">
              Enter your name
            </h2>
          </div>

          <div className="space-y-6">
            <div className="relative">
              <input
                id="name-input"
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Name"
                className="w-full bg-transparent border-b border-slate-800 py-2 text-center text-base text-slate-100 placeholder-slate-500 outline-none transition-colors duration-300 hover:border-slate-700 focus:border-indigo-400"
              />
            </div>

            <button
              type="button"
              disabled={!username.trim()}
              onClick={handleJoin}
              className="group flex w-full items-center justify-center gap-2 py-2 text-sm font-medium text-slate-400 transition-all duration-300 hover:text-white disabled:opacity-20 disabled:pointer-events-none cursor-pointer"
            >
              Join Meeting
              <span className="inline-block transition-transform duration-300 translate-x-0 group-hover:translate-x-1 text-xs">
                &rarr;
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
