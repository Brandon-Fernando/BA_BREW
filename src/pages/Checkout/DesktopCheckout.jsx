import { AnimatePresence } from "motion/react";
import "./Checkout.css"
import OrderPlaced from "./components/OrderPlaced";
import Loading from "../../components/Loading/Loading";
import { motion } from "motion/react";
import { staggerChildren } from "../../animations/motionVariants";
import CustomerInfo from "./components/CustomerInfo";
import OrderSummaryCard from "./components/OrderSummaryCard";

const DesktopCheckout = ({
  isLoading,
  orderPlaced, 
  handleChange, 
  values, 
  errors,
  handleOptIn,
  optIn,
  handlePlaceOrder,
  cart
}) => {

  return(
    <AnimatePresence mode="wait">
      {isLoading ? (
        <div className="desktop-loading">
          <Loading 
            key="loading"
            isLoading={isLoading}
            text="placing order"
          />
        </div>
      ) : orderPlaced ? (
        <OrderPlaced />
      ) : (
        <div className="desktop-checkout-container">
          {/* CUSTOMER INFO  */}
          <div className="desktop-customer-info">
            <img src="/Checkout/Checkout-Illustration.png" alt="Checkout" className="desktop-checkout-illustration"/>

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

                <span>Opt in to receive text message order updates (Optional)</span>
              </div>
            </motion.div>

            <div
              className="footer desktop-checkout-footer"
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
          </div>

          {/* CART  */}
          <div className="desktop-cart">
            <span className="checkout-subtitle">order summary</span>
            
            <div className="order-summary-wrapper">
              {cart.map((cartItem) => (
                <OrderSummaryCard item={cartItem}/>
              ))}
            </div>
          </div>
        </div>
      )}
    </AnimatePresence>
  )
}

export default DesktopCheckout;