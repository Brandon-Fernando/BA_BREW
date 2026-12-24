import { useState } from "react";
import "./Checkout.css";
import CustomerInfo from "./components/CustomerInfo";
import OrderSummaryCard from "./components/OrderSummaryCard";
import Button from "../../components/Button/Button";
import { useCart } from "../../context/CartContext";
import BackButton from "../../components/Button/BackButton";
import LoadingAnimation from "../../components/Loading/LoadingAnimation";
import { AnimatePresence, motion } from "framer-motion";
import { staggerContainer, staggerChildren, slideUpButton, slideUpCart, slideInFromLeft } from "../../animations/motionVariants";
import Loading from "../../components/Loading/Loading";
import OrderPlaced from "./components/OrderPlaced";
import { createOrder } from "./components/orderService";
import { useNavigate } from "react-router-dom";
import useIsDesktop from "../../hooks/useIsDesktop";
import DesktopCheckout from "./DesktopCheckout";


const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const Checkout = () => {
  const { cart, clearCart } = useCart();
  const [optIn, setOptIn] = useState(false);
  const [values, setValues] = useState({
    firstName: "", 
    lastName: "", 
    phoneNumber: ""
  })
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const isDesktop = useIsDesktop();

  // VALIDATE FIELD 
  const validateField = (field, value) => {
    if(!value.trim()) {
      return { 
        firstName: "error", 
        lastName: "error", 
        phoneNumber: "error"
      }[field];
    }

    if (field === "phoneNumber") {
      const digits = value.replace(/\D/g, "");

      if (!/^(?:1)?\d{10}$/.test(digits)) {
        return "Enter a valid phone number.";
      }
    }

    return "";
  }

  const handleChange = (event) => {
    const { name, value: input } = event.target;
    let value = input;

    if (name === "phoneNumber") {
      const digits = input.replace(/\D/g, "");
      const limit = digits.startsWith("1") ? 11 : 10;

      if (digits.length > limit) return;

      value = digits;
    }

    setValues((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => {
      if (!previous[name]) return previous;

      return {
        ...previous,
        [name]: validateField(name, value),
      };
    });
  };

  const handlePlaceOrder = async () => {
    const nextErrors = Object.fromEntries(
      Object.entries(values).map(([field, value]) => [
        field,
        validateField(field, value),
      ])
    );

    setErrors(nextErrors);

    const firstInvalidField = Object.keys(nextErrors).find(
      (field) => nextErrors[field]
    );

    if (firstInvalidField) {
      document.getElementById(firstInvalidField)?.focus();
      return;
    }

    // Place the order here.
    try{
      setIsLoading(true);

      await createOrder({
        checkoutData: values,
        cart: cart.map((item) => ({
          id: item.id,
          cartItemId: item.cartItemId,
          title: item.title,
          quantity: item.quantity,
          customizations: item.customizations, 
          img: item.menu === "specialty coffees" ? item.shadowSrc : item.imgSrc, 
          menu: item.menu
        })),
        textOpt: optIn
      })

      await delay(2909);
      
      setOrderPlaced(true);

      clearCart();

      
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false)
    }

  };

  const handleOptIn = () => {
    setOptIn(!optIn)
  }

  const handleTestSms = async () => {
  try {
    const response = await fetch("/api/test-sms", { method: "POST" });

    if (!response.ok) {
      throw new Error(`SMS test failed (${response.status})`);
    }

    console.log("Twilio accepted the SMS request.");
  } catch (error) {
    console.error(error);
  }
};


if(isDesktop){
  return(
    <DesktopCheckout 
      isLoading={isLoading}
      orderPlaced={orderPlaced}
      handleChange={handleChange}
      values={values}
      errors={errors}
      handleOptIn={handleOptIn}
      optIn={optIn}
      handlePlaceOrder={handlePlaceOrder}
      cart={cart}
    />
  )
}


return (
  <AnimatePresence mode="wait">
    {isLoading ? (
      <div className="checkout-load">
        <Loading 
          key="loading"
          isLoading={isLoading}
          text="placing order"
        />
      </div>
      ) : orderPlaced ? (
        <OrderPlaced />
      ) : (
        <motion.div 
          key="checkout" 
          className="checkout-container"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
        <motion.img variants={staggerChildren} src="/Checkout/Checkout-Illustration.png" alt="Checkout" className="checkout-illustration"/>

          {/* ORDER SUMMARY  */}
          <motion.div variants={staggerChildren} className="order-summary-container">
            <span className="checkout-subtitle">order summary</span>
            
            <div className="order-summary-wrapper">
              {/* <OrderSummaryCard /> */}
              {cart.map((cartItem) => (
                <OrderSummaryCard item={cartItem}/>
              ))}
            </div>
          
          </motion.div>

          <motion.div variants={staggerChildren} className="checkout-customer-wrapper">
            <span className="checkout-subtitle">customer info</span>

            <CustomerInfo 
              handleChange={handleChange}
              values={values}
              errors={errors}
            />
            
            {/* OPT IN  */}
            <div className="opt-msg">
              <div 
                onClick={() => handleOptIn()}
                className={`opt-btn ${optIn ? "confirmed" : ""}`}
              >
                {optIn && (
                  <i className="fa-solid fa-check"/>
                )}
              </div>

              <span>Text me when my drink is ready. (Optional)</span>
            </div>

            {/* <span className="opt-in-msg">By checking this box, I agree to receive SMS notifications from BA Brew regarding my drink order. Two messages per completed order. Message and data rates may apply. Reply STOP to unsubscribe and HELP for help.</span>
            
            <div className="admin-sign-in">
              <span onClick={() => navigate("/privacy-policy")}>Privacy Policy</span>
              <div className="line"/> 
              <span onClick={() => navigate("/terms-and-conditions")}>Terms & Conditions</span>
            </div> */}
          </motion.div>

          {/* ORDER BUTTON  */}
          <div
            className="footer"
            // style={{ visibility: overlayOpen ? "hidden" : "visible" }}
          >
            <motion.button 
              className="checkout-button button red"
              onClick={() => handlePlaceOrder()}
              // onClick={handleTestSms}
              // variants={slideUpCart}
              // initial="hidden"
              // animate="visible"
            >
              place order
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Checkout;