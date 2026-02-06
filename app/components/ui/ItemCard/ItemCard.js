import Image from "next/image";
import styles from "./ItemCard.module.scss";

export default function ItemCard({
  title,
  description,
  iconSrc,
  iconAlign = "center", // "center" | "left"
  // iconSize = 50,
  iconSize = 36, // Pat adjustment
  contentType = "paragraph", // 'paragraph' or 'list'
  content = null, // for custom content
}) {
  const renderContent = () => {
    if (content) {
      return content;
    }

    if (contentType === "list" && Array.isArray(description)) {
      return (
        <ul>
          {description.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      );
    }

    return <p>{description}</p>;
  };

  return (
    <div className={styles.itemCard}>
      {iconSrc && (
        <Image
          src={iconSrc}
          alt=""
          className={`${styles.iconImg} ${
            styles[
              `iconAlign${
                iconAlign.charAt(0).toUpperCase() + iconAlign.slice(1)
              }`
            ]
          }`}
          width={iconSize}
          height={iconSize}
        />
      )}

      <div
        className={`medium-large-label medium-large-label--item ${styles.itemCardTitle}`}
      >
        {title}
      </div>

      {renderContent()}
    </div>
  );
}
