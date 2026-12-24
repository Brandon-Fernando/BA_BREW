import "./DrinkPage.css";
import BackButton from "../Button/BackButton";
import { useOutletContext, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { drinkBgSlide, drinkSlide, slideUpButton, staggerChildren, staggerContainer } from "../../animations/motionVariants";
import Customize from "./components/Customize";
import { CLASSIC_COFFEES, OTHER_DRINKS, SPECIALTY_LATTES } from "../../constants/constants";
import { useState } from "react";
import { useCart } from "../../context/CartContext";

const MENU_TYPE = {
  "specialty-lattes": SPECIALTY_LATTES,
  "classic-coffees": CLASSIC_COFFEES,
  "other-drinks": OTHER_DRINKS
}

const DrinkPage = () => {
  const { menuOption, selectedDrink } = useParams();
  const { addToCart, cart } = useCart();

  const { setCartPopupOpen, overlayOpen, setItemImg } = useOutletContext(); 

  const menuType = MENU_TYPE[menuOption];
  const drink = menuType.find((item) => item.id === selectedDrink);

  const [customizations, setCustomizations] = useState(() => 
    Object.fromEntries(
      drink.options.map((group) => [
        group.label,
        group.label === "cold foam"
          ? drink.defaultColdFoam ?? group.options[0]
          : group.options[0], 
      ])
    )
  );

  const updateCustomization = (label, value) => {
    setCustomizations((prev) => ({
      ...prev, 
      [label]: value
    }))
  }

  const handleAddToCart = () => {
    addToCart({
      ...drink,
      customizations: { ...customizations },
    });
    setItemImg(drink.imgSrc)

    setCartPopupOpen(true);
  };


  return(
    <motion.div
      className="drink-container"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"  
    >
      {/* DRINK IMAGE  */}
      <div className="drink-image-wrapper">
        <motion.div 
          className="drink-bg"
          variants={drinkBgSlide}
          initial="hidden"
          animate="visible"
        />

        <motion.div 
          className="drink-wrapper"
          variants={drinkSlide}
          initial="hidden"
          animate="visible"
        >
          {menuOption === "specialty-lattes" ? (
            <img src={drink.shadowSrc} alt="" className="drink-image"/>
          ) : (
            <img src={drink.imgSrc} alt="" className="drink-image"/>
          )}

          {/* <div className="main-drink-shadow"/> */}
        </motion.div>
      </div>

      <div className="drink-body">
        {/* DRINK TITLE / DESCRIPTION */}
        <motion.div variants={staggerChildren} className="drink-title-wrapper">
          <span className="main-drink-title">{drink.title}</span>

          {/* <span className="drink-desc">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. </span> */}
        </motion.div>

        {/* CUSTOMIZE DRINK  */}
        <motion.div variants={staggerChildren}>
          <Customize 
            options={drink.options}
            selections={customizations}
            onChange={updateCustomization}
          />
      </motion.div>
      </div>

      {/* FOOTER  */}
      <div
        className="footer drink-page-footer"
        // style={{ visibility: overlayOpen ? "hidden" : "visible" }}
      >
        <motion.button 
          className="drink-button button red"
          onClick={() => handleAddToCart()}
          variants={slideUpButton}
          initial="hidden"
          animate="visible"
          whileTap={{ scale: 0.95 }}
          // exit="exit"
        >
          add to cart
        </motion.button>
      </div>
    </motion.div>
  )
}

export default DrinkPage;