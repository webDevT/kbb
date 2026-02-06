import styles from "./InfoCard.module.scss";

export default function InfoCard({ title, children }) {
  return (
    <div className="col-md-4">
      <div className={styles.infoCard}>
        <div className="medium-large-label">{title}</div>
        {children}
      </div>
    </div>
  );
}
