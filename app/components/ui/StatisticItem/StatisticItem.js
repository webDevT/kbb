import ContentText from "../ContentText/ContentText";
import styles from "./StatisticItem.module.scss";

export default function StatisticItem({ statistic, className = "" }) {
  return (
    <div className={`${styles.statisticItem} ${className}`}>
      <div className={styles.statisticItemHeader}>
        <ContentText 
          text={statistic.title}
          tag="div"
          className={styles.statisticItemTitle}
        />
      </div>

      <ContentText 
        text={statistic.percentage}
        tag="div"
        className={styles.statisticItemPercent}
      />

      <div className={styles.statisticsItemTextWrapper}>
        <ContentText 
          text={statistic.description}
          tag="div"
          className={styles.statisticsItemText}
        />
        <ContentText 
          text={statistic.details}
          tag="p"
          className={styles.statisticItemDetails}
        />
      </div>

      <div className={styles.statisticItemSubtitle}>
        <ContentText 
          text="Criteria:"
          tag="div"
          className={styles.mediumLargeLabel}
        />
      </div>

      <div className={styles.statisticItemLine}></div>

      {statistic.criteria && (
        <ul className={styles.criteriaList}>
          {statistic.criteria.map((criterion, index) => (
            <li key={index} className={styles.criteriaItem}>
              <span>{criterion}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
