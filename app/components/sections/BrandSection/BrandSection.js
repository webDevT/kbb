"use client";

import { useState } from "react";
import ContentText from "../../ui/ContentText/ContentText";
import VideoModal from "../../common/VideoModal/VideoModal";
import Image from "next/image";
import { storyPageData } from "../../../data/pages/storyPageData";
import styles from "./BrandSection.module.scss";

const BrandSection = () => {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const handleVideoClick = () => {
    console.log('Video ID:', storyPageData.brand.videoId);
    setIsVideoModalOpen(true);
  };

  const handleCloseVideo = () => {
    setIsVideoModalOpen(false);
  };

  return (
    <>
      <section className={`${styles.brand} brand`} id="brand">
        <div className="container-fluid">
          <div className={styles.brandContent}>
            <ContentText 
              tag="h2" 
              className="h2"
              text={storyPageData.brand.title}
            />

            <ContentText 
              tag="div" 
              className="subtitle2 center"
              text={storyPageData.brand.subtitle}
            />

            <div className={styles.playVideoWrapper} onClick={handleVideoClick}>
              <Image 
                src={storyPageData.brand.videoButton.icon} 
                alt="Video play button" 
                width={90}
                height={90}
              />
              <div className={styles.playVideoText}>
                {storyPageData.brand.videoButton.text}
              </div>
            </div>
          </div>
        </div>
      </section>

      <VideoModal
        isOpen={isVideoModalOpen}
        onClose={handleCloseVideo}
        videoId={storyPageData.brand.videoId}
        platform="vimeo"
      />
    </>
  );
};

export default BrandSection;
