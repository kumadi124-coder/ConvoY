"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { StreamTheme } from "@stream-io/video-react-sdk";
import axios from "axios";
import { AlertCircle, ArrowLeft } from "lucide-react";
import StreamProvider from "@/app/providers/stream-provider";
import MeetingRoom from "@/app/components/meeting-room";

interface User {
  id: string;
  name: string;
}

const MeetingPage = () => {
  const searchParams = useSearchParams();
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const callId = params.id;
  const name = searchParams.get("name") || "Guest";

  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setUser({
      id: name.toLowerCase().replace(/\s+/g, "-"),
      name,
    });
  }, [name]);

  useEffect(() => {
    const getToken = async () => {
      if (!user) return;
      try {
        const { data } = await axios.post("/api/token", { userId: user.id });
        if (data.token) {
          setToken(data.token);
        } else {
          setError("Failed to authenticate session.");
        }
      } catch (err: any) {
        setError(err.message || "An unexpected error occurred.");
      }
    };
    getToken();
  }, [user]);

  if (error) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-4 text-slate-200 antialiased">
        <div className="flex max-w-sm flex-col items-center text-center">
          <div className="mb-4 rounded-full bg-red-500/10 p-3 text-red-400">
            <AlertCircle className="h-6 w-6" />
          </div>
          <h1 className="text-lg font-medium text-slate-100">
            Something went wrong
          </h1>
          <p className="mt-2 text-sm text-slate-400 line-clamp-2">{error}</p>

          <button
            onClick={() => router.push("/")}
            className="mt-8 flex items-center cursor-pointer gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-slate-300 border border-slate-800 transition-colors hover:bg-slate-800 hover:text-slate-100"
          >
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </button>
        </div>
      </main>
    );
  }

  if (!token || !user) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 antialiased">
        <div className="flex flex-col items-center gap-6">
          <div className="satisfying-loader">
            <div className="ring"></div>
            <div className="ring"></div>
            <div className="ring"></div>
            <div className="core"></div>
          </div>
          <p className="text-sm font-medium tracking-wide text-slate-400 animate-pulse">
            Connecting securely...
          </p>
        </div>
      </main>
    );
  }

  const handleLeave = () => {
    router.push("/");
  };

  return (
    <StreamProvider user={user} token={token}>
      <StreamTheme>
        <main className="min-h-screen bg-slate-950 text-slate-100 antialiased">
          <div className="flex h-screen items-center justify-center font-light tracking-wide text-slate-400">
            <MeetingRoom
              callId={callId}
              onLeave={handleLeave}
              userId={user.id}
            />
          </div>
        </main>
      </StreamTheme>
    </StreamProvider>
  );
};

export default MeetingPage;
