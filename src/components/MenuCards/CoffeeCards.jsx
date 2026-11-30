import "./CoffeeCards.css";
import { motion } from "framer-motion";
import { staggerContainer, staggerChildren } from "../../animations/motionVariants";
import { Link } from "react-router-dom";

const COFFEE_OPTIONS = [
  {
    label: "Specialty Coffees", 
    src: "/Menu/Specialty-Coffees.png", 
    parentClass: "card-top", 
    childClass: "card-content-top", 
    path: "specialty-coffees"
  }, 
  {
    label: "Classic Coffees", 
    src: "/Menu/Classic-Coffees.png", 
    parentClass: "card-middle", 
    childClass: "card-content-middle", 
    path: "classic-coffees"
  }, 
  {
    label: "Other Drinks", 
    src: "/Menu/Other-Drinks.png", 
    parentClass: "card-bottom", 
    childClass: "card-content-bottom", 
    path: "other-drinks"
  }
]

export default function CoffeeCards() {
  return (
    <motion.div
      className="cards"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      {COFFEE_OPTIONS.map((option) => (
        <motion.article
          className={`card ${option.parentClass}`}
          variants={staggerChildren}
          // variants={{
          //   ...staggerChildren,
          //   pressed: { scale: 0.95, transition: { duration: 0.08 } },
          // }}
          // whileTap="pressed"
          whileTap={{ scale: 0.95 }}
        >
          <Link 
            className={`menu-link ${option.childClass}`}
            to={`/menu/${option.path}`}
          >
            <span>{option.label}</span>

            <img className={option.path} src={option.src} alt="Coffee" />
          </Link>
        </motion.article>
      ))}
    </motion.div>
  );
}