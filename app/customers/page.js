"use client";

import { useState } from "react";
import Header from "../components/layout/header/header";
import Footer from "../components/layout/Footer/Footer";
import PageHeader from "../components/sections/PageHeader/PageHeader";
import ContentText from "../components/ui/ContentText/ContentText";
import ContentSection from "../components/ui/ContentSection/ContentSection";
import Testimonial from "../components/ui/Testimonial/Testimonial";
import VideoItem from "../components/ui/VideoItem/VideoItem";
import VideoModal from "../components/common/VideoModal/VideoModal";

// Import data
import { customersData } from "../data/pages/customersData";
// customersContent is now part of customersData.content

// Import images
import playBlueIcon from "../../public/play-blue.svg";

// Import styles
import styles from "./customers.module.scss";

export default function Customers() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [currentVideoId, setCurrentVideoId] = useState(null);

  const handleVideoClick = (videoId) => {
    setCurrentVideoId(videoId);
    setIsVideoModalOpen(true);
  };

  const handleCloseVideo = () => {
    setIsVideoModalOpen(false);
    setCurrentVideoId(null);
  };

  return (
    <>
    <Header />

    <section className={`page-content ${styles.pageContentCustomers}`}>
        <div className="container-fluid">
          <PageHeader
            title={customersData.title}
            subtitle={customersData.subtitle}
            showVideo={customersData.showVideo}
            videoText={customersData.videoText}
            videoIcon={playBlueIcon}
            videoId={customersData.videoId}
            videoPlatform={customersData.videoPlatform}
          />

          <div className="row">
            <div className="col-lg-6">
              <div className={styles.customersContent}>
                {/* Goal Section */}
                <ContentSection sectionType="content">
                   <ContentText 
                     text={customersData.content.goal.title}
                     tag="h3"
                     className={styles.goalTitle}
                   />
                   <ContentText 
                     text={customersData.content.goal.description}
                     className={styles.goalDescription}
                   />
                </ContentSection>

                {/* Feedback Section */}
                <ContentSection sectionType="content">
                   <ContentText 
                     text={customersData.content.feedback.title}
                     tag="div"
                     className={styles.feedbackTitle}
                   />
                   <ContentText 
                     text={customersData.content.feedback.description}
                     className={styles.feedbackDescription}
                   />

                   {/* Testimonials */}
                   {customersData.content.feedback.testimonials.map((testimonial, index) => (
                    <Testimonial 
                      key={index} 
                      testimonial={testimonial}
                    />
                  ))}
                </ContentSection>

                {/* Videos Section */}
                <ContentSection sectionType="content">
                   <ContentText 
                     text={customersData.content.customersSection.title}
                     tag="h3"
                     className={styles.customersSectionTitle}
                   />
                   <ContentText 
                     text={customersData.content.customersSection.description}
                     className={styles.customersSectionDescription}
                   />

                   {/* Customer Videos */}
                   <div className={styles.customersVideos}>
                     {customersData.content.customersSection.videos.map((video, index) => (
                      <VideoItem 
                        key={index} 
                        video={video}
                        onVideoClick={handleVideoClick}
                      />
                    ))}
                  </div>
                </ContentSection>
              </div>
            </div>
          </div>
        </div>
    </section>

    {/* Video Modal */}
    <VideoModal
      isOpen={isVideoModalOpen}
      onClose={handleCloseVideo}
      videoId={currentVideoId}
      platform="vimeo"
    />

    <Footer />
    </>
  );
}