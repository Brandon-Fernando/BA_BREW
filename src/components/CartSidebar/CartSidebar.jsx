import { motion } from "framer-motion";
import { menuSidebarSlide, sidebarSlide, slideUpButton, staggerChildren, staggerContainer } from "../../animations/motionVariants";
import "./CartSidebar.css";
import CursiveTitles from "../CursiveTitles/CursiveTitles";
import CartItems from "./components/CartItems";
import Button from "../Button/Button";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";

const CartSidebar = ({onClose}) => {
  const navigate = useNavigate();
  const { cart, updateQuantity, removeFromCart } = useCart();

  const cartLength = cart.length;
  console.log(cart)

  const handleCheckoutClick = (path) => {
    onClose();
    navigate(path)
  }

	return(
		<motion.aside
			className="cart-sidebar-container"
			variants={menuSidebarSlide}
			initial="hidden"
			animate="visible"
			exit="exit"
		>

			{/* TITLE  */}
			<div className="cart-title-wrapper">
        <div className="cart-title-logo-wrapper">
          <img src="/Logo/SecondaryLogo.svg" alt="Logo" className="cart-title-logo"/>
          <div className="header-break" />
          <span className="cart-title">Cart {cart.length > 0 ? `(${cart.length})` : ""}</span>
        </div>
        

        <div onClick={() => onClose()} className="header-btns cart-btns">
          <i className="fa-solid fa-x"/>
        </div>
      </div>

      {cart.length > 0 ? (
        <CartItems 
          cart={cart}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
        />
      ) : (
        <motion.div
          className="empty-cart-wrapper"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.img variants={staggerChildren} src="/States/Empty-State.png" alt="Empty" className="empty-cart"/>

          <div className="empty-cart-msg">
            <motion.span variants={staggerChildren} className="msg-title">empty cart</motion.span>
            <motion.span variants={staggerChildren} className="msg-subtitle">Your drinks will show up here once you add to cart.</motion.span>
          </div>
        </motion.div>
      )}
     

      <div className="cart-button-wrapper">
        <motion.button 
          onClick={() => handleCheckoutClick(cart.length > 0 ? "/checkout" : "/menu")} 
          className="cart-btn button red"
          variants={slideUpButton}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {cart.length > 0 ? (
            <span>checkout</span>
          ) : (
            <span>go to menu</span>
          )}
        </motion.button>
        {/* <Button onClick={() => handleCheckoutClick()} size="regular" text="checkout"/> */}
      </div>

		</motion.aside>	
	)
}

export default CartSidebar;