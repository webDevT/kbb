import ItemCard from "../components/ui/ItemCard";
import Header from "../components/layout/header/header";
import Footer from "../components/layout/Footer/Footer";
import PageHeader from "../components/sections/PageHeader/PageHeader";
import VehicleItem from "../components/ui/VehicleItem";
import ContentText from "../components/ui/ContentText";
import ContentImage from "../components/ui/ContentImage";
import ContentSection from "../components/ui/ContentSection";
import styles from "./valuation.module.scss";

// Import data
import { valuationData } from "../data/pages/valuationData";
// All data is now in valuationData

// Import utilities
import { buildClassName } from "../utils/classNameHelper";

// Import images
import playBlueIcon from "../../public/play-blue.svg";

export default function Valuation() {
    return (
        <>
        <Header />


        <section className="page-content">
        <div className="container-fluid">
          {/* Header Section */}
          <PageHeader
            title={valuationData.title}
            subtitle={valuationData.subtitle}
            showVideo={valuationData.showVideo}
            videoText={valuationData.videoText}
            videoIcon={playBlueIcon}
            videoId={valuationData.videoId}
            videoPlatform={valuationData.videoPlatform}
          />

          {/* Hero Image Section */}
          <ContentSection sectionType="hero">
            <ContentImage
              src={valuationData.content.heroImage.src}
              alt={valuationData.content.heroImage.alt}
              width={valuationData.content.heroImage.width}
              height={valuationData.content.heroImage.height}
              className={buildClassName(valuationData.content.heroImage.styles.join(' '), styles)}
            />
          </ContentSection>

          {/* Content Section */}
          <ContentSection sectionType="content">
            <ContentText
              text={valuationData.content.valuationDescription.text}
              className={buildClassName(valuationData.content.valuationDescription.styles.join(' '), styles)}
            />

            <ContentText
              text={valuationData.content.categoriesTitle.text}
              className={buildClassName(valuationData.content.categoriesTitle.styles.join(' '), styles)}
            />

            <ContentText
              text={valuationData.content.principlesText.text}
              tag="p"
              className={buildClassName(valuationData.content.principlesText.styles.join(' '), styles)}
            />

            <ContentText
              text={valuationData.content.definitionsTitle.text}
              tag="h3"
              className={buildClassName(valuationData.content.definitionsTitle.styles.join(' '), styles)}
            />
          </ContentSection>

          {/* Vehicle Items Grid Section */}
          <ContentSection sectionType="grid">
            <div className={`row ${styles.vehicleItems}`}>
              {valuationData.vehicleItems.map((item, index) => (
                <div key={index} className="col-lg-3 col-md-6">
            <VehicleItem
                    image={item.image}
                    alt={item.alt}
                    title={item.title}
                    description={item.description}
                    width={item.width}
                    height={item.height}
            />
          </div>
              ))}
        </div>
          </ContentSection>
        
          {/* Analytics Items Grid Section */}
          <ContentSection sectionType="grid">
        <div className={`row ${styles.valuationAnaliticItems}`}>
              {valuationData.featureCards.map((card, index) => (
                <div key={index} className="col-lg-4 col-md-4">
                  <ItemCard
                    title={card.title}
                    description={card.description}
                    iconSrc={card.iconSrc}
                  />
              </div>
              ))}
</div>
          </ContentSection>

          {/* Data Points Section */}
          <ContentSection sectionType="content">
            <ContentImage
              src={valuationData.content.bottomImage.src}
              alt={valuationData.content.bottomImage.alt}
              width={valuationData.content.bottomImage.width}
              height={valuationData.content.bottomImage.height}
              className={buildClassName(valuationData.content.bottomImage.styles.join(' '), styles)}
            />

            <ContentText
              text={valuationData.content.dataPointsTitle.text}
              tag="h4"
              className={buildClassName(valuationData.content.dataPointsTitle.styles.join(' '), styles)}
            />

          <div className={`row ${styles.vehicleItems2}`}>
              {valuationData.dataPoints.map((item, index) => (
                <div key={index} className="col-lg-3 col-md-6">
                  <ItemCard
                    title={item.title}
                    description={item.description}
                    iconSrc={item.iconSrc}
                    contentType="list"
                  />
            </div>
              ))}
              </div>
          </ContentSection>

        </div>
        </section>

        <Footer />
        </>
    );
}