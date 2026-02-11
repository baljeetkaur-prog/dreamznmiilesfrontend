import React, { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa";
import "./ScrollToTopButton.css";

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const scrollWrapper = document.querySelector(".scroll-wrapper");

    if (!scrollWrapper) return;

    const toggleVisibility = () => {
      if (scrollWrapper.scrollTop > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    scrollWrapper.addEventListener("scroll", toggleVisibility);

    return () => {
      scrollWrapper.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  const scrollToTop = () => {
    const scrollWrapper = document.querySelector(".scroll-wrapper");
    if (scrollWrapper) {
      scrollWrapper.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <button
      className={`scroll-to-top-btn ${visible ? "visible" : ""}`}
      onClick={scrollToTop}
    >
      <FaArrowUp />
    </button>
  );
}
