import { useState, useEffect } from "react";
import { StreamVideoClient } from "@stream-io/video-react-sdk";
import { StreamChat } from "stream-chat";
import type { User } from "stream-chat";
import { UseStreamClientProps } from "@/app//types/stream";

export const useStreamClient = ({
  apiKey,
  user,
  token,
}: UseStreamClientProps) => {
  const [videoClient, setvideoClient] = useState<StreamVideoClient | null>(
    null,
  );
  const [chatClient, setchatClient] = useState<StreamChat | null>(null);

  useEffect(() => {
    if (!user || !token || !apiKey) return;
    let isMounted = true;

    const initClient = async () => {
      try {
        const tokenProvider = () => Promise.resolve(token);

        const myVideoClient = new StreamVideoClient({
          apiKey,
          user,
          tokenProvider,
        });

        const myChatClient = StreamChat.getInstance(apiKey);

        await myChatClient.connectUser(user, token);
        if (isMounted) {
          setvideoClient(myVideoClient);
          setchatClient(myChatClient);
        }
      } catch (error) {
        console.log("Client initialization error: ", error);
      }
    };
    initClient();
    return () => {
      isMounted = false;
      if (videoClient) {
        videoClient.disconnectUser().catch(console.error);
      }
      if (chatClient) {
        chatClient.disconnectUser().catch(console.error);
      }
    };
  }, [apiKey, user, token]);

  return { videoClient, chatClient };
};
