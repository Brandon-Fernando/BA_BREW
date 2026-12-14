import { useState } from "react";
import { staggerChildren } from "../../animations/motionVariants";
import CursiveTitles from "../../components/CursiveTitles/CursiveTitles";
import CoffeeCards from "../../components/MenuCards/CoffeeCards";
import MenuCategories from "./components/MenuCategories";
import MenuList from "./components/MenuList";
import Specialty from "./components/Specialty";
import "./Menu.css";
import { motion } from "motion/react";
import { CLASSIC_COFFEES, OTHER_DRINKS, SPECIALTY_LATTES } from "../../constants/constants";

const MENU_CATEGORIES = [
  {
    label: "Specialty Lattes", 
    key: "specialty-lattes",
    lightImg: "/MenuCategories/specialty-light.png", 
    darkImg: "/MenuCategories/specialty-dark.png"
  }, 
  {
    label: "Classic Coffees", 
    key: "classic-coffees",
    lightImg: "/MenuCategories/classic-light.png", 
    darkImg: "/MenuCategories/classic-dark.png"
  }, 
  {
    label: "Other Drinks", 
    key: "other-drinks",
    lightImg: "/MenuCategories/other-light.png", 
    darkImg: "/MenuCategories/other-dark.png"
  }
];

const MENU_TYPE = {
  "specialty-lattes": SPECIALTY_LATTES,
  "classic-coffees": CLASSIC_COFFEES, 
  "other-drinks": OTHER_DRINKS
}

const Menu = () => {
  const [chosenCategory, setChosenCategory] = useState("specialty-lattes");
  const menu = MENU_TYPE[chosenCategory]

  return(
    <div className="menu-container">
      {/* <CoffeeCards /> */}
      

      {/* MENU CATEGORIES  */}
      <MenuCategories chosenCategory={chosenCategory} setChosenCategory={setChosenCategory} categories={MENU_CATEGORIES}/>

      {chosenCategory === "specialty-lattes" ? (
        <Specialty path={chosenCategory} menu={menu}/>
      ) : (
        <MenuList path={chosenCategory} menu={menu}/>
      )}
    </div>
  )
}

export default Menu;