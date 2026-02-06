'use client';

import { useState, useEffect } from 'react';

const useScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when page is scrolled down
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  // Scroll to top function with smooth animation
  const scrollToTop = () => {
    const startPosition = window.pageYOffset;
    const startTime = performance.now();
    
    // Faster, more responsive duration
    const baseDuration = 400; // reduced base time
    const distanceMultiplier = startPosition / 2000; // less impact from distance
    const duration = Math.min(baseDuration + distanceMultiplier * 100, 800); // max 800ms

    // Ease-in-out function - fast start and end, slower middle
    const easeInOut = (t) => {
      return t < 0.5 
        ? 4 * t * t * t  // fast start (cubic ease-in)
        : 1 - Math.pow(-2 * t + 2, 3) / 2; // fast end (cubic ease-out)
    };

    const animateScroll = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeInOut(progress);
      
      const currentPosition = startPosition * (1 - easedProgress);
      window.scrollTo(0, currentPosition);
      
      if (progress < 1) {
        requestAnimationFrame(animateScroll);
      }
    };

    requestAnimationFrame(animateScroll);
  };

  return {
    isVisible,
    scrollToTop
  };
};

export default useScrollToTop;
