import Link from "next/link";
import Image from "next/image";
import styles from "./RightToolItem.module.scss";

// Component to render individual right tool item
export default function RightToolItem({ item, style }) {
  if (item.type === "image") {
    return (
  
        <div className={styles.rightToolItem} style={style}>
          <Image
            src={item.imageSrc}
            alt={item.imageAlt}
            className={styles.rightToolItemsImg}
            width={300}
            height={400}
          />
        </div>
   
    );
  }

  return (
  
      <div className={`${styles.rightToolItem} ${item.id === 6 ? styles.rightToolItemCenter : ''}`} style={style}>
        <div className={styles.rightToolItemIcon}>
          <svg
            className={item.icon.className}
            data-name={item.icon.dataName}
            style={item.icon.style}
            xmlns="http://www.w3.org/2000/svg"
            viewBox={item.icon.viewBox}
          >
            <path d={item.icon.path}></path>
          </svg>
        </div>

        <div className={styles.rightToolItemTitle}>
          {item.title}
        </div>

        <p>{item.description}</p>

        <Link href={item.link.href} className={styles.rightToolItemLink}>
          {item.link.text}
        </Link>
      </div>
 
  );
}
