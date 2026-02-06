"use client";
import Image from "next/image";
// SVG file will be used via public path
import VideoModal from "../../common/VideoModal/VideoModal";
import { useVideoModal } from "../../../hooks/useVideoModal";
import styles from "./HeroSection.module.scss";

export default function HeroSection() {
  const { isOpen, currentVideoId, currentVideoUrl, currentPlatform, openVideo, closeVideo } = useVideoModal();

  const handleVideoClick = () => {
    // Using the same Vimeo video ID from the original HTML
    openVideo("148951069", null, "vimeo");
  };

  return (
    <>
      <section className={`${styles.mainScreen} ${styles.mainScreenLanding} ${styles.mainScreenShowroom}`}>
        <div className={styles.mainScreenContent}>
          <div className="container-fluid">
            <h1 className={`${styles.mainScreenTitle} center`}>
              The Kelley Blue Book<sup>®</sup> Price Advisor
            </h1>

            <div className={`large-label center ${styles.largeLabel}`}>
              Bringing Buyers and Sellers Together
            </div>

            <div className={`play-video-wrapper ${styles.playVideoWrapper}`} onClick={handleVideoClick}>
              <Image src="/play.svg" alt="Video play button" width={90} height={90} />
              <div className={`play-video__text ${styles.playVideoText}`}>How it works</div>
            </div>
          </div>
        </div>
      </section>
      
      <VideoModal 
        isOpen={isOpen} 
        onClose={closeVideo}
        videoId={currentVideoId}
        videoUrl={currentVideoUrl}
        platform={currentPlatform}
      />
    </>
  );
}
