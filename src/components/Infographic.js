import React, { useState, useEffect, useRef } from 'react';
import './Infographic.css'; // Ensure this path is correct

const Infographic = ({ imagePath, bodyContent }) => {
  const [isVisible, setIsVisible] = useState(false);
  const infographicRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Stop observing after the element is visible
        }
      },
      { threshold: 0.1 } // Adjust threshold as needed
    );

    if (infographicRef.current) {
      observer.observe(infographicRef.current);
    }

    return () => {
      if (infographicRef.current) {
        observer.unobserve(infographicRef.current);
      }
    };
  }, []);

  return (
    <div ref={infographicRef} className={`infographic ${isVisible ? 'slide-in' : ''}`}>
      <img alt = "" src={imagePath} />
      {bodyContent}
    </div>
  );
};

export default Infographic;
