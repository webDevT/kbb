import Image from "next/image";
import ItemCard from "../../ui/ItemCard";
import styles from "./PricingProcess.module.scss";

// Import images
import escapeCar from "../../../../public/escape-600px-09.jpg";
import number1 from "../../../../public/1.png";
import number2 from "../../../../public/2.png";
import number3 from "../../../../public/3.png";
import number4 from "../../../../public/4.png";
import showroomIpad from "../../../../public/showroom-ipad-12.jpg";

export default function PricingProcess() {
  return (
    <div className={styles.pricingProcess}>
      <div className={styles.pricingProcessHeader}>
        <Image src={escapeCar} alt="" className={styles.pricingProcessImgCar} width={600} height={400} />

        <h3 className={`h3 center ${styles.pricingProcessTitle}`}>
          Putting It All Together
        </h3>

        <div className={`subtitle3 center blue ${styles.pricingProcessSubtitle}`}>
          How do all of the pieces fit together? Here&apos;s how you get to the
          Kelley Blue Book® Fair Market Range
        </div>
      </div>

      <div className="row g-0">
        <div className="col-lg-4 col-md-4">

          <div className={styles.item}>
            <p>
              Let&apos;s say you are looking at a 2016 Ford Escape, SUV, and you
              want to know a fair price to pay. A few simple steps will give
              you the Kelley Blue Book® Fair Market Range.
            </p>
          </div>

          <ItemCard
            iconSrc={number1}
            title="Enter your zip code"
            description="This will highlight the Kelley Blue Book® Fair Market Range in your local geographic area."
            iconAlign="left"
          />

          <ItemCard
            iconSrc={number2}
            title="Enter the make, model and year of desired vehicle"
            description="Enter your vehicle data."
            iconAlign="left"
          />

          <ItemCard
            iconSrc={number3}
            title="Add the color and any additional features"
            description="This narrows the price to a more relevant Kelley Blue Book® Fair Market Range."
            iconAlign="left"
          />

          <ItemCard
            iconSrc={number4}
            title="You Get Your Kelley Blue Book® Fair Market Range"
            description="The Kelley Blue Book® Price Advisor takes the vehicle information you enter and uses actual recent sales transactions of comparably equipped cars to determine the Kelley Blue Book® Fair Market Range."
            iconAlign="left"
          />

        </div>

        <div className="col-lg-8 col-md-8">
          <div className={styles.showroomIpadWrapper}>
            <Image
              src={showroomIpad}
              alt=""
              className={styles.showroomIpad}
              width={800}
              height={600}
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
}
