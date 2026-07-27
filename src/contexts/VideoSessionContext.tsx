"use client";

import { createContext, useContext } from "react";

type VideoSessionContextValue = {
  contentReady: boolean;
};

export const VideoSessionContext = createContext<VideoSessionContextValue>({
  contentReady: false,
});

export function useVideoSession() {
  return useContext(VideoSessionContext);
}
