import Header from "../components/layout/header/header";
import PageHeader from "../components/sections/PageHeader/PageHeader";
import InfoCard from "../components/ui/InfoCard";
import ContentText from "../components/ui/ContentText/ContentText";
import ContentImage from "../components/ui/ContentImage/ContentImage";
import ContentSection from "../components/ui/ContentSection/ContentSection";
import StatisticItem from "../components/ui/StatisticItem/StatisticItem";
import Footer from "../components/layout/Footer/Footer";

// Import data
import { tipsData } from "../data/pages/tipsData";
import { infoCardData } from "../data/shared/infoCardData";

// Import images
import playBlueIcon from "../../public/play-blue.svg";

// Import styles
import styles from "./tips.module.scss";

export default function Tips() {
    return (
        <>
        <Header />
       
        <section className="page-content">
        <div className="container-fluid">
         <PageHeader
           title={tipsData.title}
           subtitle={tipsData.subtitle}
           showVideo={tipsData.showVideo}
           videoText={tipsData.videoText}
           videoIcon={playBlueIcon}
           videoId={tipsData.videoId}
           videoPlatform={tipsData.videoPlatform}
         />

          {/* Info Cards Section */}
          <ContentSection sectionType="content">
            <div className="row g-0 infoCards">
              {infoCardData.tips.map((card, index) => (
                <InfoCard key={index} title={card.title}>
                  <p>{card.content}</p>
                </InfoCard>
              ))}
            </div>
          </ContentSection>

          {/* Prices Section */}
          <ContentSection sectionType="hero">
            <div className={styles.pricesSection}>
              <div className={styles.pricesSectionHeader}>
                <div className={styles.carImageWrapper}>
                  <ContentImage
                    src={tipsData.content.pricesSection.carImage.src}
                    alt={tipsData.content.pricesSection.carImage.alt}
                    width={tipsData.content.pricesSection.carImage.width}
                    height={tipsData.content.pricesSection.carImage.height}
                    className={styles.pricesImgCar}
                    size="large"
                  />
                </div>

                <ContentImage
                  src={tipsData.content.pricesSection.logo.src}
                  alt={tipsData.content.pricesSection.logo.alt}
                  width={tipsData.content.pricesSection.logo.width}
                  height={tipsData.content.pricesSection.logo.height}
                  className={styles.tipsLogo}
                />

                <ContentText 
                  text={tipsData.content.pricesSection.title}
                  tag="h3"
                  className={`h3 center ${styles.pricesSectionTitle}`}
                />

                <div className="row">
                  <div className="col-md-6">
                    <ContentText 
                      text={tipsData.content.pricesSection.description[0]}
                      tag="p"
                    />
                  </div>
                  <div className="col-md-6">
                    <ContentText 
                      text={tipsData.content.pricesSection.description[1]}
                      tag="p"
                    />
                  </div>
                </div>
              </div>

              {/* Statistics Section */}
              <div className={styles.statisticItems}>
                <div className="row">
                  {tipsData.content.statistics.map((statistic, index) => (
                    <div key={index} className="col-lg-3 col-md-6 col-sm-6">
                      <StatisticItem statistic={statistic} />
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </ContentSection>

        </div>
        </section>

        <Footer />
        </>
    );
}