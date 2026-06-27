"use client";
import { useRef, useState, useEffect } from "react";
import {
  Call,
  CallControls,
  SpeakerLayout,
  StreamCall,
  useStreamVideoClient,
} from "@stream-io/video-react-sdk";
import type { MeetingRoomProps } from "@/app//types/stream";
import "@stream-io/video-react-sdk/dist/css/styles.css";

const MeetingRoom = ({ callId, userId, onLeave }: MeetingRoomProps) => {
  const client = useStreamVideoClient();
  const [call, setCall] = useState<Call | null>(null);
  const [error, setError] = useState(null);

  const joinedRef = useRef(false);
  const leavingRef = useRef(false);

  const callType = "default";

  useEffect(() => {
    if (!client || joinedRef.current) return;
    joinedRef.current = true;

    const init = async () => {
      try {
        const myCall = client.call(callType, callId);
        await myCall.getOrCreate({
          data: {
            // @ts-ignore
            created_by_id: userId,
            members: [{ user_id: userId, role: "call_member" }],
          },
        });

        await myCall.join();
        await myCall.startClosedCaptions({ language: "en" });

        myCall.on("call.session_ended", () => {
          console.log("session ended");
          onLeave?.();
        });

        setCall(myCall);
      } catch (error: any) {
        setError(error.message);
      }
    };

    init();

    return () => {
      if (call && !leavingRef.current) {
        leavingRef.current = true;
        call.stopClosedCaptions().catch(() => {});
        call.leave().catch(() => {});
      }
    };
  }, [client, callId, userId]);

  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 p-4 text-center">
        <div className="w-full max-w-md rounded-2xl border border-red-500/20 bg-red-500/5 p-6 backdrop-blur-xl">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10 text-red-500">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="h-6 w-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-slate-100">
            Connection Error
          </h3>
          <p className="mt-2 text-sm text-slate-400">{error}</p>
        </div>
      </div>
    );
  }

  if (!call) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 gap-4">
        <div className="relative flex items-center justify-center">
          <div className="h-16 w-16 animate-spin rounded-full border-4 border-slate-800 border-t-blue-500" />
          <div className="absolute h-10 w-10 animate-ping rounded-full bg-blue-500/10" />
        </div>
        <div className="text-center">
          <h3 className="text-sm font-medium tracking-wide text-slate-200 uppercase">
            Setting up your room
          </h3>
          <p className="text-xs text-slate-500 mt-1">Loading Meeting...</p>
        </div>
      </div>
    );
  }

  const handleLeaveClick = async () => {
    if (leavingRef.current) {
      onLeave?.();
      return;
    }

    leavingRef.current = true;
    try {
      if (call) {
        await call.stopClosedCaptions().catch(() => {});
        await call.leave().catch(() => {});
      }
    } catch (error) {
      console.error("Error leaving call: ", error);
    } finally {
      onLeave?.();
    }
  };

  return (
    <StreamCall call={call}>
      <div className="grid h-screen w-screen grid-rows-[1fr_84px] overflow-hidden bg-[#090b11] font-sans antialiased text-slate-100 select-none">
        {/* Main Video Arena: Centers content and gives it explicit space */}
        <div className="relative flex items-center justify-center p-3 md:p-4 min-h-0 overflow-hidden">
          <div
            className="h-full w-full max-w-[1600px] rounded-2xl border border-slate-900/80 bg-slate-950/40 shadow-2xl overflow-hidden
      [&_.str-video__speaker-layout]:h-full 
      [&_.str-video__speaker-layout]:w-full
      [&_.str-video__speaker-layout-wrapper]:h-full
      [&_.str-video__video-renderer]:rounded-xl"
          >
            <SpeakerLayout />
          </div>
        </div>

        {/* Dedicated Control Bar Strip: Locked to the bottom viewport segment */}
        <div className="flex w-full items-center justify-center bg-[#0d111a]/90 border-t border-slate-900/50 px-4 z-40 backdrop-blur-md">
          <div
            className="flex items-center justify-center w-full max-w-xl rounded-xl border border-slate-800/30 bg-slate-900/30 p-2 shadow-inner
      [&_.str-video__call-controls]:flex 
      [&_.str-video__call-controls]:w-full 
      [&_.str-video__call-controls]:justify-center 
      [&_.str-video__call-controls]:gap-4
      [&_.str-video__call-controls]:border-none 
      [&_.str-video__call-controls]:bg-transparent 
      [&_.str-video__call-controls]:p-0"
          >
            <CallControls onLeave={handleLeaveClick} />
          </div>
        </div>
      </div>
    </StreamCall>
  );
};

export default MeetingRoom;
