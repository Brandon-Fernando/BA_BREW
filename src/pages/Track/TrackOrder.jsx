import BackButton from "../../components/Button/BackButton";
import ProgressBar from "./components/ProgressBar";
import "./Track.css"
import { motion } from "motion/react";
import { staggerChildren, staggerContainer } from "../../animations/motionVariants";
import OrderInfoCard from "./components/OrderInfoCard";
import { useEffect, useState } from "react";
import { getAllOrders } from "../Checkout/components/orderService";
import { useParams } from "react-router-dom";
import Loading from "../../components/Loading/Loading";

const TrackOrder = () => {
  const [order, setOrder] = useState();
  const { orderNum } = useParams()

  

  useEffect(() => {
    const loadOrder = async () => {
      try{
        const allOrders = await getAllOrders();
        const matchingOrder = allOrders.find(
          (orders) => String(orders.orderNumber) === orderNum
        )

        setOrder(matchingOrder)
      } catch (error) {
        console.error(error)
      }
    }

    loadOrder();
  }, [orderNum])

  if (!order) {
    return (
      <div className="track-order-load">
        <div className="load-track">
          <Loading isLoading={true} text={"loading order"}/>
        </div>
       
      </div>
    );
  }


  return (
    <motion.div 
      className="track-order-container"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
       {/* <ProgressBar /> */}
      <motion.div variants={staggerChildren} className="progress-bar-card">
        <ProgressBar order={order}/>
      </motion.div>

      {/* ILLUSTRATION  */}
      <motion.div
        className="order-progress-illustration"
      >
        <div className="empty-cart-msg">
          <motion.span variants={staggerChildren} className="msg-title">
            {order.status === "preparing" ? (
              <span>Preparing Drink</span>
            ) : (
              <span>Order Complete</span>
            )}
          </motion.span>
          {order.status === "preparing" ? (
            <motion.span variants={staggerChildren} className="msg-subtitle">Your drink is being prepared.</motion.span>
          ) : (
            <motion.span variants={staggerChildren} className="msg-subtitle">Your order is ready for pickup.</motion.span>
          )}
        </div>

        <motion.img
          variants={staggerChildren}
          src={
            order.status === "preparing"
              ? "/Track/Preparing.png"
              : "/Track/Completed.png"
          }
          alt={order.status === "preparing" ? "Preparing your order" : "Order completed"}
          className={`track-img ${order.status}`}
        />
      </motion.div>

      {/* ORDER INFO CARD */}
      <motion.div className="order-inf-card" variants={staggerChildren}>
        <OrderInfoCard order={order}/>
      </motion.div>
    </motion.div>
  );
}

export default TrackOrder;