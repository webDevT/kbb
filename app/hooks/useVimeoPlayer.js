"use client";
import { useEffect, useCallback } from "react";

export function useVimeoPlayer(iframeRef, isOpen) {
  const play = useCallback(() => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      iframeRef.current.contentWindow.postMessage('{"method":"play"}', '*');
    }
  }, [iframeRef]);

  const pause = useCallback(() => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      iframeRef.current.contentWindow.postMessage('{"method":"pause"}', '*');
    }
  }, [iframeRef]);

  const unload = useCallback(() => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      iframeRef.current.contentWindow.postMessage('{"method":"unload"}', '*');
    }
  }, [iframeRef]);

  useEffect(() => {
    if (!isOpen) {
      unload();
    }
  }, [isOpen, unload]);

  return {
    play,
    pause,
    unload
  };
}
