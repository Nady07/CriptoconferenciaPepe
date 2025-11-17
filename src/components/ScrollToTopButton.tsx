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

  if (!isVisible) return null; // <-- Aquí cambiamos 'false' por 'null'

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-6 right-6 bg-[#e1f529] text-black text-3xl p-3 rounded-full shadow-lg hover:bg-white transition-colors z-50"
      aria-label="Scroll to top"
    >
      <i className="bx bx-chevron-up"></i>
    </button>
  );
};

export default ScrollToTopButton;
