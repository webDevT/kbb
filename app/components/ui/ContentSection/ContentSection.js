import styles from "./ContentSection.module.scss";

export default function ContentSection({ 
  children, 
  className = "",
  sectionType = "default" // "hero", "content", "grid", "image"
}) {
  return (
    <section className={`${styles.contentSection} ${styles[sectionType]} ${className}`}>
      {children}
    </section>
  );
}
