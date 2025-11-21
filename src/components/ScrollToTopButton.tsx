import { useState, useEffect } from "react";

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 200);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 bg-gradient-to-br from-[#1753e2] to-[#6769ac] text-white text-2xl sm:text-3xl p-2 sm:p-3 rounded-full shadow-lg hover:from-[#1e62ff] hover:to-[#7879d4] transition-all duration-300 z-50"
      aria-label="Scroll to top"
    >
      <i className="bx bx-chevron-up"></i>
    </button>
  );
};

export default ScrollToTopButton;
