"use client";
import { useState } from "react";
import Image from "next/image";
import VideoModal from "../../common/VideoModal/VideoModal";

// Reusable PageHeader component for different pages
export default function PageHeader({ 
  title, 
  subtitle, 
  showVideo = false, 
  videoText = "Play video",
  videoIcon = "/play-blue.svg",
  videoId = null,
  videoUrl = null,
  videoPlatform = "vimeo"
}) {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const handleVideoClick = () => {
    setIsVideoModalOpen(true);
  };

  const handleCloseVideo = () => {
    setIsVideoModalOpen(false);
  };
  return (
    <div className="page-header">
      <h1 className="h1 center">{title}</h1>
      <div className="subtitle2 center page-content--subtitle">
        {subtitle}
      </div>

      {showVideo && (
        <div className="play-video-wrapper play-video-wrapper--blue" onClick={handleVideoClick}>
          <Image src={videoIcon} alt="Video play button" width={90} height={90} />
          <div className="play-video__text">{videoText}</div>
        </div>
      )}

      {showVideo && (videoId || videoUrl) && (
        <VideoModal
          isOpen={isVideoModalOpen}
          onClose={handleCloseVideo}
          videoId={videoId}
          videoUrl={videoUrl}
          platform={videoPlatform}
        />
      )}
    </div>
  );
}
