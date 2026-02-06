import Header from "../components/layout/header/header";
import Footer from "../components/layout/Footer/Footer";
import BrandSection from "../components/sections/BrandSection";
import ContentText from "../components/ui/ContentText/ContentText";
import ContentImage from "../components/ui/ContentImage/ContentImage";
import ContentSection from "../components/ui/ContentSection/ContentSection";
import TimelineItem from "../components/ui/TimelineItem/TimelineItem";
import VehicleItem from "../components/ui/VehicleItem/VehicleItem";
import Image from "next/image";

// Import data
import { storyPageData } from "../data/pages/storyPageData";

// Import styles
import styles from "./story.module.scss";

export default function Story() {
  return (
    <>
      <Header />
      <BrandSection />
      
      {/* Customer Trust Section */}
      <ContentSection className={`${styles.customerTrust} section`}>
        <div className="container-fluid">
          <ContentImage
            src={storyPageData.customerTrust.image.src}
            alt={storyPageData.customerTrust.image.alt}
            width={storyPageData.customerTrust.image.width}
            height={storyPageData.customerTrust.image.height}
            className="customer-trust__img"
          />

          <div className="row">
            <div className="col-md-6">
              <ContentText
                tag="p"
                text={storyPageData.customerTrust.paragraphs[0]}
              />
            </div>
            <div className="col-md-6">
              <ContentText
                tag="p"
                text={storyPageData.customerTrust.paragraphs[1]}
              />
            </div>
          </div>

          <div className="customer-trust__items">
            <div className="row">
              {storyPageData.timeline.map((item, index) => (
                <div key={index} className="col-lg-2 col-md-6">
                  <div className="customer-trust__item">
                    <TimelineItem
                      year={item.year}
                      yearColor={item.yearColor}
                      title={item.title}
                      description={item.description}
                    />
                  </div>
                </div>
              ))}
            </div>

            <ContentImage
              src={storyPageData.today.phoneImage.src}
              alt={storyPageData.today.phoneImage.alt}
              width={storyPageData.today.phoneImage.width}
              height={storyPageData.today.phoneImage.height}
              className="customer-trust__phone-img"
            />

            <ContentText
              tag="div"
              className="very-large-label bold center"
              text={storyPageData.today.title}
            />
            <ContentText
              tag="div"
              className="very-large-label center blue"
              text={storyPageData.today.subtitle}
            />

            <div className="row customer-trust__row">
              <div className="col-md-6">
                <ContentText
                  tag="p"
                  className="customer-trust__text"
                  text={storyPageData.today.paragraphs[0]}
                />
              </div>
              <div className="col-md-6">
                <ContentText
                  tag="p"
                  className="customer-trust__text"
                  text={storyPageData.today.paragraphs[1]}
                />
              </div>
            </div>

            <ContentImage
              src={storyPageData.today.tabletImage.src}
              alt={storyPageData.today.tabletImage.alt}
              width={storyPageData.today.tabletImage.width}
              height={storyPageData.today.tabletImage.height}
              className="tablet-img"
            />

            <ContentText
              tag="div"
              className="very-small-label center"
              text={storyPageData.today.disclaimer}
            />
          </div>
        </div>
      </ContentSection>

      {/* Vehicle Lifecycle Section */}
      <ContentSection className={`${styles.vehicleLifecycle} section`}>
        <div className="container-fluid">
          <Image
            src={storyPageData.vehicleLifecycle.icon}
            alt="An automotive tachometer icon"
            className="center customer-trust__icon"
            width={100}
            height={100}
          />

          <ContentText
            tag="h3"
            className="center bold"
            text={storyPageData.vehicleLifecycle.title}
          />

          <ContentText
            tag="div"
            className="subtitle3 center"
            text={storyPageData.vehicleLifecycle.subtitle}
          />

          <div className="row">
            {storyPageData.vehicleLifecycle.values.map((value, index) => (
              <div key={index} className="col-lg-2 col-md-6">
                <VehicleItem
                  image={value.image.src}
                  alt={value.image.alt}
                  title={value.title}
                  description={value.description}
                  width={value.image.width}
                  height={value.image.height}
                  className="vehicle-item"
                />
                {value.additionalTitle && (
                  <div className="vehicle-item">
                    <h4 className="h4 light-blue">
                      {value.additionalTitle}
                    </h4>
                    <p className="body2">
                      {value.additionalDescription}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </ContentSection>

      <Footer />
    </>
  );
}