import Image from "next/image";
import styles from "./ContentImage.module.scss";

export default function ContentImage({ 
  src, 
  alt, 
  width = 300, 
  height = 200, 
  className = "",
  priority = false,
  size = "normal" // "normal" or "large"
}) {
  const finalWidth = size === "large" ? width * 2 : width;
  const finalHeight = size === "large" ? height * 2 : height;
  
  return (
    <div className={`${styles.contentImage} ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={finalWidth}
        height={finalHeight}
        priority={priority}
      />
    </div>
  );
}
