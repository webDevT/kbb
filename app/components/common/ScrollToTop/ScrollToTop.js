"use client";
import useScrollToTop from "../../../hooks/useScrollToTop";
import { FaChevronUp } from "react-icons/fa";
import styles from "./ScrollToTop.module.scss";

export default function ScrollToTop() {
  const { isVisible, scrollToTop } = useScrollToTop();

  return (
    <div 
      className={`${styles.top} ${isVisible ? styles.visible : ''}`} 
      onClick={scrollToTop}
    >
      <FaChevronUp />
    </div>
  );
}
