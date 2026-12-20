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
import usePreloadImages from "../../hooks/usePreloadImages";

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

const MENU_IMAGES = [
  ...MENU_CATEGORIES.flatMap((category) => [
    category.lightImg,
    category.darkImg,
  ]),

  ...SPECIALTY_LATTES.map((drink) => drink.imgSrc),
  ...CLASSIC_COFFEES.map((drink) => drink.imgSrc),
  ...OTHER_DRINKS.map((drink) => drink.imgSrc),

  // Add any additional SVGs or background images here
  // "/Menu/background.svg",
  // "/Menu/decoration.svg",
].filter(Boolean);

const Menu = () => {
  const [chosenCategory, setChosenCategory] =
    useState("specialty-lattes");

  const isLoaded = usePreloadImages(MENU_IMAGES);
  const menu = MENU_TYPE[chosenCategory];

  if (!isLoaded) {
    return (
      <div className="menu-loading" role="status">
        <div className="menu-loader" />
        <span>Loading menu...</span>
      </div>
    );
  }

  return (
    <div className="menu-container">
      <MenuCategories
        chosenCategory={chosenCategory}
        setChosenCategory={setChosenCategory}
        categories={MENU_CATEGORIES}
      />

      {chosenCategory === "specialty-lattes" ? (
        <Specialty path={chosenCategory} menu={menu} />
      ) : (
        <MenuList path={chosenCategory} menu={menu} />
      )}
    </div>
  );
};

export default Menu;