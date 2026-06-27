import type { User } from "stream-chat";
import type { ReactNode } from "react";
import { ParamValue } from "next/dist/server/request/params";

export interface UseStreamClientProps {
  apiKey?: string;
  user: User;
  token: string;
}

export interface StreamProviderProps {
  children: ReactNode;
  user: User;
  token: string;
}

export interface MeetingRoomProps {
  callId: string;
  userId: string;
  onLeave: () => void;
}
