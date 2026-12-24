import Popup from "./Popup";
import "./CartPopup.css"
import { motion } from "framer-motion";
import Button from "../Button/Button";
import { useLayoutEffect, useRef } from "react";
import HandwritingText from "../HandwritingText";
import { staggerContainer, staggerChildren } from "../../animations/motionVariants";
import { useNavigate } from "react-router-dom";

const CartPopup = ({setCartPopupOpen, setCartSidebarOpen, itemImg}) => {
  const navigate = useNavigate();
  const handleViewCart = () => {
    setCartPopupOpen(false)
    // navigate("/cart")
    setCartSidebarOpen(true)
  }

  const handleAddMore = () => {
    setCartPopupOpen(false)
    navigate(-1)
  }

 
  return(
    <Popup>
      <motion.div 
        className="cart-popup-wrapper"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.img variants={staggerChildren} src="/Popup/Cart-Popup-Illustration.png" alt="Cart Popup" className="cart-popup-illustration"/>

        <div className="cart-popup-info">
          <motion.div variants={staggerChildren} className="cart-popup-drink">
            <img src={itemImg} alt="Drink" className="popup-drink"/>
            <div className="popup-shadow"/>
          </motion.div>

          <motion.span variants={staggerChildren} className="cart-popup-title">Added to Cart</motion.span>
        </div>


        {/* BUTTONS  */}
        <div className="popup-buttons">
          <motion.button onClick={() => handleViewCart()} variants={staggerChildren} className="popup-button button light">view cart</motion.button>

          <motion.button onClick={() => handleAddMore()} variants={staggerChildren} className="popup-button button red">add more items</motion.button>
        </div>

      </motion.div>
    </Popup>
  )
}

export default CartPopup;