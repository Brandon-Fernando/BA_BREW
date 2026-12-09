import { useEffect, useRef, useState } from "react";

const SPECIALTY_FILTER = [
  { id: "coffee-espresso", label: "Coffee & Espresso" },
  { id: "matcha", label: "Matcha" },
];

const temp = [1, 2, 3, 1, 3,1, 23, 12, 13, 2, 134, 3]

const Specialty = () => {
  const [activeSection, setActiveSection] = useState("coffee-espresso");
  const filterBarRef = useRef(null);

  useEffect(() => {
    const updateActiveSection = () => {
      const filterBottom = filterBarRef.current.getBoundingClientRect().bottom;
      const matchaTop = document
        .getElementById("matcha")
        .getBoundingClientRect().top;

      // A short Matcha section might reach the bottom of the page
      // before its heading reaches the filter bar.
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
    <div className="specialty-container">
      <nav ref={filterBarRef} className="specialty-filter" aria-label="Drink sections">
        {SPECIALTY_FILTER.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className={activeSection === id ? "active" : ""}
            aria-current={activeSection === id ? "location" : undefined}
            onClick={() => {
              document.getElementById(id).scrollIntoView({ behavior: "smooth" });
            }}
          >
            {label}
          </button>
        ))}
      </nav>
      
      <div className="specialty-scroll">
    <section id="coffee-espresso" className="specialty-section">
            <h2>Coffee &amp; Espresso</h2>
            {/* Render your coffee cards here */}
            {temp.map((te) => (
              <div className="tem">
              
              </div>
            ))}
          </section>

          <section id="matcha" className="specialty-section">
            <h2>Matcha</h2>
            {/* Render your matcha cards here */}
          </section>
      </div>
      
    </div>
  );
};

export default Specialty;