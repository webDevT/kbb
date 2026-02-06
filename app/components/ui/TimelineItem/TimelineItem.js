import styles from './TimelineItem.module.scss';

const TimelineItem = ({ year, yearColor, title, description }) => {
  return (
    <div className={styles.timelineItem}>
      <div className={`${styles.year} ${styles[`year--${yearColor}`]}`}>
        {year}
      </div>
      <h4 className={styles.title}>
        {title}
      </h4>
      <p className={styles.description}>
        {description}
      </p>
    </div>
  );
};

export default TimelineItem;
