"use client";
import { useState, useEffect } from "react";

export function useHeader() {
  const [isSticky, setIsSticky] = useState(false);
  const [isMenuActive, setIsMenuActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuActive(!isMenuActive);
    };

  const closeMenu = () => {
    setIsMenuActive(false);
  };

  return {
    isSticky,
    isMenuActive,
    toggleMenu,
    closeMenu
  };
}
