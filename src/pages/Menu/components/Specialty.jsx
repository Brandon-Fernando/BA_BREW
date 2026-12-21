import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { drinkFilter } from "../../../animations/motionVariants";
import { staggerContainer, staggerChildren } from "../../../animations/motionVariants";
import { Link } from "react-router-dom";

const SPECIALTY_FILTER = [
  { id: "coffee-espresso", label: "Coffee & Espresso" },
  { id: "matcha", label: "Matcha" },
  // { id: "chai", label: "Chai" }
];

const Specialty = ({path, menu}) => {
  const [activeSection, setActiveSection] = useState("coffee-espresso");
  const filterBarRef = useRef(null);

  useEffect(() => {
    const updateActiveSection = () => {
      const filterBottom = filterBarRef.current.getBoundingClientRect().bottom;
      const matchaTop = document
        .getElementById("matcha")
        .getBoundingClientRect().top;

      const { scrollHeight } = document.documentElement;
      const atBottom =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= scrollHeight - 2;

      setActiveSection(
        matchaTop <= filterBottom + 17 || atBottom
          ? "matcha"
          : "coffee-espresso"
      );
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <motion.div 
      className="specialty-container"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      <motion.nav variants={staggerChildren} ref={filterBarRef} className="specialty-filter" aria-label="Drink sections">
        {SPECIALTY_FILTER.map(({ id, label }) => (
          <motion.button
            key={id}
            type="button"
            className="drink-filter-button"
            // variants={drinkFilter}
            // initial="inactive"
            // animate={activeSection === id ? "active" : "inactive"}
            aria-current={activeSection === id ? "location" : undefined}
            onClick={() => {
              document.getElementById(id).scrollIntoView({ behavior: "smooth" });
            }}
          >
            {label}
          </motion.button>
        ))}
      </motion.nav>
      
      <div className="specialty-scroll">
        <motion.section variants={staggerChildren} id="coffee-espresso" className="specialty-section">
          <span className="specialty-subtitle">Coffee &amp; Espresso</span>

          <div className="drink-menu-card-container">
            {menu
              .filter((drink) => drink.type === "espresso")
              .map((drink, index) => (
                <Link
                  key={drink.id}
                  className="drink-link"
                  to={`/menu/${path}/${drink.id}`}
                >
                  <div className="drink-card-bg-wrapper">
                    <img
                      src={drink.imgSrc}
                      alt={drink.title}
                      loading={index < 4 ? "eager" : "lazy"}
                      decoding="async"
                      className="drink-imgs"
                    />
                    <div className="drink-card-bg" />
                    <div className="drink-shadow" />
                  </div>
                  <span className="drink-title">{drink.title}</span>
                </Link>
              ))}
          </div>
          
        </motion.section>

        <motion.section variants={staggerChildren} id="matcha" className="specialty-section">
          <span className="specialty-subtitle">Matcha</span>
          
          <div className="drink-menu-card-container">
            {menu
              .filter((drink) => drink.type === "matcha")
              .map((drink, index) => (
                <Link
                  key={drink.id}
                  className="drink-link"
                  to={`/menu/${path}/${drink.id}`}
                >
                  <div className="drink-card-bg-wrapper">
                    <img
                      src={drink.imgSrc}
                      alt={drink.title}
                      loading={index < 4 ? "eager" : "lazy"}
                      decoding="async"
                      className="drink-imgs"
                    />
                    <div className="drink-card-bg" />
                    <div className="drink-shadow" />
                  </div>
                  <span className="drink-title">{drink.title}</span>
                </Link>
              ))}
          </div>
        </motion.section>

        {/* <motion.section variants={staggerChildren} id="chai" className="specialty-section">
          <span className="specialty-subtitle">Chai</span>
          
          <div className="drink-menu-card-container">
            {menu
              .filter((drink) => drink.type === "matcha")
              .map((drink) => (
                <Link
                  key={drink.id}
                  className="drink-link"
                  to={`/menu/${path}/${drink.id}`}
                >
                  <div className="drink-card-bg-wrapper">
                    <img src="/Group 176.png" alt="" className="drink-imgs" />
                    <div className="drink-card-bg" />
                    <div className="drink-shadow" />
                  </div>
                  <span className="drink-title">{drink.title}</span>
                </Link>
              ))}
          </div>
        </motion.section> */}
      </div>
      
    </motion.div>
  );
};

export default Specialty;