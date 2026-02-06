import Image from "next/image";
import styles from "./VehicleItem.module.scss";

const VehicleItem = ({ 
  image, 
  alt, 
  title, 
  description, 
  width = 300, 
  height = 200,
  className = ""
}) => {
  return (
    <div className={`${styles.vehicleItem} ${className}`}>
        {image && (
          <Image
            src={image}
            alt={alt}
            width={width}
            height={height}
          />
        )}
      <h4 className={`${styles.title} ${styles.center} ${styles.lightBlue}`}>
        {title}
      </h4>
      <p className={styles.description}>
        {description}
      </p>
    </div>
  );
};

export default VehicleItem;
