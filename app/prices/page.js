import Header from "../components/layout/header/header";
import Footer from "../components/layout/Footer/Footer";
import PageHeader from "../components/sections/PageHeader/PageHeader";
import InfoCard from "../components/ui/InfoCard";
import PricingProcess from "../components/sections/PricingProcess";
import ContentImage from "../components/ui/ContentImage";
import ContentSection from "../components/ui/ContentSection";
import styles from "./prices.module.scss";

// Import data
import { pricesData } from "../data/pages/pricesData";
import { infoCardData } from "../data/shared/infoCardData";
import { imageData } from "../data/shared/imageData";

// Import images
import playBlueIcon from "../../public/play-blue.svg";


export default function Prices() {
    return (
        <>
        <Header />
       
      
    <section className="page-content">
        <div className="container-fluid">
          {/* Header Section */}
          <PageHeader
            title={pricesData.title}
            subtitle={pricesData.subtitle}
            showVideo={pricesData.showVideo}
            videoText={pricesData.videoText}
            videoIcon={playBlueIcon}
            videoId={pricesData.videoId}
            videoPlatform={pricesData.videoPlatform}
          />

          {/* Hero Image Section */}
          <ContentSection sectionType="hero">
            <ContentImage
              src={imageData.prices.priceAdvisorData.src}
              alt={imageData.prices.priceAdvisorData.alt}
              width={imageData.prices.priceAdvisorData.width}
              height={imageData.prices.priceAdvisorData.height}
              className={`${styles.pricesImgWrapper} ${styles.pricesImg}`}
              priority={imageData.prices.priceAdvisorData.priority}
            />
          </ContentSection>

          {/* Info Cards Section */}
          <ContentSection sectionType="content">
            <div className="row g-0 infoCards">
              {infoCardData.prices.map((card, index) => (
                <InfoCard key={index} title={card.title}>
                  {Array.isArray(card.content) ? (
                    card.content.map((paragraph, pIndex) => (
                      <p key={pIndex}>{paragraph}</p>
                    ))
                  ) : (
                    <p>{card.content}</p>
                  )}
                </InfoCard>
              ))}
            </div>
          </ContentSection>

          {/* Pricing Process Section */}
          <ContentSection sectionType="grid">
            <PricingProcess />
          </ContentSection>
        
      </div>
    </section>
  

    <Footer />
        </>
    );
  }