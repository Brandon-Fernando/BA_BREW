import { useState, useEffect } from "react";
import MenuCategories from "./components/MenuCategories";
import MenuList from "./components/MenuList";
import Specialty from "./components/Specialty";
import {
  CLASSIC_COFFEES,
  OTHER_DRINKS,
  SPECIALTY_LATTES,
} from "../../constants/constants";
import "./Menu.css";

const MENU_CATEGORIES = [
  {
    label: "Specialty Lattes",
    key: "specialty-lattes",
    lightImg: "/MenuCategories/specialty-light.webp",
    darkImg: "/MenuCategories/specialty-dark.webp",
  },
  {
    label: "Classic Coffees",
    key: "classic-coffees",
    lightImg: "/MenuCategories/classic-light.webp",
    darkImg: "/MenuCategories/classic-dark.webp",
  },
  {
    label: "Other Drinks",
    key: "other-drinks",
    lightImg: "/MenuCategories/other-light.webp",
    darkImg: "/MenuCategories/other-dark.webp",
  },
];

const MENU_TYPE = {
  "specialty-lattes": SPECIALTY_LATTES,
  "classic-coffees": CLASSIC_COFFEES,
  "other-drinks": OTHER_DRINKS,
};

const Menu = () => {
  const [chosenCategory, setChosenCategory] =
    useState("specialty-lattes");

  useEffect(() => {
    MENU_CATEGORIES.forEach(({ lightImg, darkImg }) => {
      [lightImg, darkImg].forEach((src) => {
        const img = new Image();
        img.fetchPriority = "low";
        img.src = src;
      });
    });
  }, []);

  const menu = MENU_TYPE[chosenCategory];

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