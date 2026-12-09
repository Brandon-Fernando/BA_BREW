import { staggerChildren } from "../../animations/motionVariants";
import CursiveTitles from "../../components/CursiveTitles/CursiveTitles";
import CoffeeCards from "../../components/MenuCards/CoffeeCards";
import MenuList from "./components/MenuList";
import "./Menu.css";
import { motion } from "motion/react";

const Menu = () => {

  return(
    <div className="menu-container">
      {/* TITLE  */}
      {/* <img src="/Menu/Menu.png" alt="Menu" className="menu-title"/> */}
      {/* <div className="menu-title">
        <span>Drinks</span>
        
        <div className="menu-cursive">
          <CursiveTitles type="menu"/>
        </div>
        
      </div> */}
      {/* <motion.img variants={staggerChildren} initial="hidden" animate="visible" src="/Menu/Menu-Title.png" alt="Menu" className="menu-title"/> */}

      {/* MENU LIST  */}
      <CoffeeCards />
    </div>
  )
}

export default Menu;