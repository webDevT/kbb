"use client";
import { useState } from "react";

export function useVideoModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentVideoId, setCurrentVideoId] = useState(null);
  const [currentVideoUrl, setCurrentVideoUrl] = useState(null);
  const [currentPlatform, setCurrentPlatform] = useState("vimeo");

  const openVideo = (videoId, videoUrl, platform = "vimeo") => {
    setCurrentVideoId(videoId);
    setCurrentVideoUrl(videoUrl);
    setCurrentPlatform(platform);
    setIsOpen(true);
  };

  const closeVideo = () => {
    setIsOpen(false);
    setCurrentVideoId(null);
    setCurrentVideoUrl(null);
    setCurrentPlatform("vimeo");
  };

  return {
    isOpen,
    currentVideoId,
    currentVideoUrl,
    currentPlatform,
    openVideo,
    closeVideo
  };
}
