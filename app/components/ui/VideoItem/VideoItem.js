import ContentText from "../ContentText/ContentText";
import ContentImage from "../ContentImage/ContentImage";
import styles from "./VideoItem.module.scss";

export default function VideoItem({ video, onVideoClick, className = "" }) {
  return (
    <div className={`${styles.videoItem} ${className}`}>
      <ContentText 
        text={video.title}
        className={styles.videoTitle}
      />
      <div 
        className={styles.videoImage}
        onClick={() => onVideoClick(video.videoId)}
        style={{ cursor: "pointer" }}
      >
        <ContentImage
          src={video.imageSrc}
          alt={video.imageAlt}
          width={video.width}
          height={video.height}
        />
      </div>
    </div>
  );
}
