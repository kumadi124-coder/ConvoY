import { useStreamClient } from "../hooks/use-stream-client";
import { StreamProviderProps } from "../types/stream";
import { StreamVideo } from "@stream-io/video-react-sdk";
import { Chat } from "stream-chat-react";

const apiKey = process.env.NEXT_PUBLIC_STREAM_API_KEY;

const StreamProvider = ({ children, user, token }: StreamProviderProps) => {
  const { videoClient, chatClient } = useStreamClient({ user, apiKey, token });

  if (!videoClient || !chatClient) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-[#090b11] p-6 text-center antialiased">
        <div className="flex flex-col items-center gap-5">
          {/* Concentric Satisfying Motion Ring Loader */}
          <div className="relative flex h-14 w-14 items-center justify-center">
            {/* Outer spinning dash */}
            <div className="absolute h-full w-full animate-spin rounded-full border-2 border-slate-800 border-t-blue-500 duration-1000"></div>
            {/* Inner counter-rotating ring */}
            <div className="absolute h-9 w-9 animate-spin rounded-full border-2 border-transparent border-b-indigo-500/60 duration-700 [animation-direction:reverse]"></div>
            {/* Soft glowing core */}
            <div className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_12px_rgba(96,165,250,0.8)]"></div>
          </div>

          {/* Micro Typography */}
          <div className="space-y-1">
            <p className="text-xs font-semibold tracking-[0.2em] text-slate-300 uppercase animate-pulse">
              Connecting
            </p>
            <p className="text-[11px] text-slate-500 tracking-normal">
              Establishing a secure audio & video handshake...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <StreamVideo client={videoClient}>
      <Chat client={chatClient}>{children}</Chat>
    </StreamVideo>
  );
};

export default StreamProvider;
