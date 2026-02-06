"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
// SVG file will be used via public path
import { useVimeoPlayer } from "../../../hooks/useVimeoPlayer";
import styles from "./VideoModal.module.scss";

export default function VideoModal({ isOpen, onClose, videoId, videoUrl, platform = "vimeo" }) {
  const iframeRef = useRef(null);
  const { unload } = useVimeoPlayer(iframeRef, isOpen);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      // Stop video when modal closes
      if (platform === "vimeo") {
        unload();
      }
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose, platform, unload]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  // Support for different video platforms
  const getVideoEmbedUrl = () => {
    if (videoUrl) return videoUrl;
    
    if (videoId) {
      let url = "";
      switch (platform) {
        case "vimeo":
          url = `https://player.vimeo.com/video/${videoId}?autoplay=1`;
          break;
        case "youtube":
          url = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
          break;
        default:
          url = `https://player.vimeo.com/video/${videoId}?autoplay=1&hd=1&show_title=1&show_byline=1&show_portrait=0&fullscreen=1&api=1`;
      }
      console.log('Video URL:', url);
      return url;
    }
    console.log('No videoId provided');
    return "";
  };

  const generateIframeId = () => {
    return `fancybox-frame${Date.now()}`;
  };

  return (
    <div className={styles.videoModal} onClick={handleBackdropClick}>
            <Image
        src="/close-modal.svg" 
        alt="Close button" 
        width={26}
        height={26}
        className={styles.closeModal}
        onClick={onClose}
            />
      <div className={styles.searchModalContent}>
        {getVideoEmbedUrl() && (
          <iframe
            ref={iframeRef}
            id={generateIframeId()}
            name={generateIframeId()}
            className={`${styles.fancyboxIframe} ${platform === 'vimeo' ? styles.vimeoPlayer : ''}`}
            frameBorder="0"
            vspace="0"
            hspace="0"
            webkitallowfullscreen=""
            mozallowfullscreen=""
            allowFullScreen=""
            allow="autoplay; fullscreen; picture-in-picture"
            scrolling="auto"
            src={getVideoEmbedUrl()}
            title="Video Player"
          />
        )}
      </div>
    </div>
  );
}
