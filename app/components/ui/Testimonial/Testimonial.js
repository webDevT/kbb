import ContentText from "../ContentText/ContentText";
import styles from "./Testimonial.module.scss";

export default function Testimonial({ testimonial, className = "" }) {
  return (
    <div className={`${styles.testimonial} ${className}`}>
      <ContentText 
        text={testimonial.quote}
        className={styles.testimonialQuote}
      />
      <ContentText 
        text={testimonial.author}
        className={styles.testimonialAuthor}
      />
    </div>
  );
}
