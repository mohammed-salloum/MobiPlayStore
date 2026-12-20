
import { useState, useEffect, useRef, useMemo, useContext } from "react";
import { ThemeContext } from "../../context/ThemeContextValue";
import { useTranslation } from "react-i18next";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./HappyClientsSection.css";
import AnimatedBackground from "../Common/AnimatedBackground/AnimatedBackground";

/**
 * HappyClientsSection Component
 * -----------------------------
 * Displays a carousel of client testimonials with:
 *   - Automatic sliding every 5 seconds
 *   - Manual navigation via arrows and dots
 *   - RTL/LTR support based on current language
 *   - Animated background
 *   - Theme support (light/dark)
 */
const HappyClientsSection = () => {
  // Get current theme
  const { theme } = useContext(ThemeContext);

  // Translation hook and RTL detection
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  // Fetch and memoize testimonials from translations
  const testimonials = useMemo(() => {
    const testimonialsRaw = t("happyClients.testimonials", {
      returnObjects: true,
    });

    return Array.isArray(testimonialsRaw) ? testimonialsRaw : [];
  }, [t]);

  // Extend testimonials for seamless infinite looping
  const extendedTestimonials = useMemo(() => {
    if (!testimonials.length) return [];

    return [
      testimonials[testimonials.length - 1],
      ...testimonials,
      testimonials[0],
    ];
  }, [testimonials]);

  // ===== Carousel Logic =====
  const [currentIndex, setCurrentIndex] = useState(1);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const intervalRef = useRef(null);

  // Move to next slide
  const nextSlide = () => {
    setTransitionEnabled(true);
    setCurrentIndex((prev) => prev + 1);
  };

  // Move to previous slide
  const prevSlide = () => {
    setTransitionEnabled(true);
    setCurrentIndex((prev) => prev - 1);
  };

  // Auto-slide effect
  useEffect(() => {
    intervalRef.current = setInterval(nextSlide, 5000);

    return () => clearInterval(intervalRef.current);
  }, [currentIndex]);

  // Handle seamless loop
  const handleTransitionEnd = () => {
    if (currentIndex >= extendedTestimonials.length - 1) {
      setTransitionEnabled(false);
      setCurrentIndex(1);
    } else if (currentIndex <= 0) {
      setTransitionEnabled(false);
      setCurrentIndex(extendedTestimonials.length - 2);
    }
  };

  // Calculate translateX for carousel movement
  const getTranslateX = () => (isRTL ? 1 : -1) * currentIndex * 100;

  // Go to a specific slide
  const goToSlide = (index) => {
    setTransitionEnabled(true);
    setCurrentIndex(index + 1);
  };

  // Get currently active dot index
  const getActiveDotIndex = () => {
    const idx = currentIndex - 1;

    if (idx < 0) return testimonials.length - 1;
    if (idx >= testimonials.length) return 0;

    return idx;
  };

  return (
    <section
      className={`happy-clients-section ${theme}`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* Animated Background */}
      <AnimatedBackground theme={theme} />

      {/* Overlay */}
      <div className="overlay"></div>

      <div className="clients-content">
        {/* Section Title */}
        <h2 className="clients-title">
          {t("happyClients.title")}
        </h2>

        {/* Carousel Container */}
        <div className="clients-carousel-wrapper">
          {/* Left arrow */}
          <button
            className="arrow left"
            onClick={isRTL ? nextSlide : prevSlide}
          >
            <FaChevronLeft />
          </button>

          {/* Carousel track */}
          <div
            className={`client-card ${
              transitionEnabled
                ? "transition-enabled"
                : "transition-disabled"
            }`}
            style={{
              transform: `translateX(${getTranslateX()}%)`,
              transition: transitionEnabled
                ? "transform 0.35s ease-out"
                : "none",
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {/* Individual testimonial slides */}
            {extendedTestimonials.map((client, i) => (
              <div key={i} className="client-slide">
                <p className="client-text">â€œ{client.text}â€</p>
                <h5 className="client-name">{client.name}</h5>
                <span className="client-role">{client.role}</span>
              </div>
            ))}
          </div>

          {/* Right arrow */}
          <button
            className="arrow right"
            onClick={isRTL ? prevSlide : nextSlide}
          >
            <FaChevronRight />
          </button>
        </div>

        {/* Carousel dots */}
        <div className="carousel-dots">
          {testimonials.map((_, i) => (
            <span
              key={i}
              className={`dot ${
                i === getActiveDotIndex() ? "active" : ""
              }`}
              onClick={() => goToSlide(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HappyClientsSection;
