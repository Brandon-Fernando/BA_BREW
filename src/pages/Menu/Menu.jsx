import { useState } from "react";
import { staggerChildren } from "../../animations/motionVariants";
import CursiveTitles from "../../components/CursiveTitles/CursiveTitles";
import CoffeeCards from "../../components/MenuCards/CoffeeCards";
import MenuCategories from "./components/MenuCategories";
import MenuList from "./components/MenuList";
import Specialty from "./components/Specialty";
import "./Menu.css";
import { motion } from "motion/react";
import { SPECIALTY_COFFEES } from "../../constants/constants";

const MENU_CATEGORIES = [
  {
    label: "Specialty Lattes", 
    key: "specialty",
    lightImg: "/MenuCategories/specialty-light.png", 
    darkImg: "/MenuCategories/specialty-dark.png"
  }, 
  {
    label: "Classic Coffees", 
    key: "classic",
    lightImg: "/MenuCategories/classic-light.png", 
    darkImg: "/MenuCategories/classic-dark.png"
  }, 
  {
    label: "Other Drinks", 
    key: "other",
    lightImg: "/MenuCategories/other-light.png", 
    darkImg: "/MenuCategories/other-dark.png"
  }
];

const MENU_TYPE = {
  "specialty": SPECIALTY_COFFEES,
}

const Menu = () => {
  const [chosenCategory, setChosenCategory] = useState("specialty");
  const menu = MENU_TYPE[chosenCategory]

  return(
    <div className="menu-container">
      {/* <CoffeeCards /> */}
      

      {/* MENU CATEGORIES  */}
      <MenuCategories chosenCategory={chosenCategory} setChosenCategory={setChosenCategory} categories={MENU_CATEGORIES}/>

      <Specialty menu={menu}/>
    </div>
  )
}

export default Menu;