import styles from "./ContentText.module.scss";

export default function ContentText({ 
  text, 
  className = "", 
  tag = "div",
  children 
}) {
  const Tag = tag;
  
  return (
    <Tag className={`${styles.contentText} ${className}`}>
      {text && text}
      {children && children}
    </Tag>
  );
}
