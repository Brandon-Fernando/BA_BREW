import { useEffect, useState } from "react";
import { getAllOrders, subscribeToOrders } from "../../Checkout/components/orderService";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { staggerContainer, staggerChildren, adminCards, statusChange, statusChangeDot } from "../../../animations/motionVariants";
import LoadingAnimation from "../../../components/Loading/LoadingAnimation";

const AdminOrderList = ({
  filteredOrders, 
  loading, 
  activeOrderId, 
  handleSelect
}) => {
 

  // Replace useState(filteredOrders[0]) with this, before the loading return.

  
      
  if (loading) {
    return(
      <div className="admin-loading">
        <LoadingAnimation isLoading={loading}/>
      </div>
    )
  }

  if (filteredOrders.length === 0){
    return(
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
    )
  }

   
  return(
    <motion.div className="admin-order-list-container">
      {filteredOrders.map((order) => (
        <motion.div
          key={order.id}
          className="order-card"
          variants={adminCards}
          layout="position"
          transition={{ layout: { duration: 0.35, ease: "easeInOut" } }}
          animate={order.id === activeOrderId ? "selected" : "unselected"}
          onClick={() => handleSelect(order.id)}
          whileTap={{scale: 0.9}}
        >
          {/* STATUS / BUTTON  */}
          {/* <div className="admin-order-status">
            <div>
              <span className="order-status-text">{order.status}</span>
            </div>

            <i className="fa-solid fa-ellipsis-vertical"/>
          </div>

          <div className="admin-order-info">
            <span className="admin-order-num">Order #{order.orderNumber} • {order.cart.length} Drink(s)</span>

            <span className="admin-order-flname">{order.customerInfo.firstName} {order.customerInfo.lastName}</span>

            <span className="admin-order-time"> 
              {order.orderedAt?.toDate().toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                // year: "numeric",
                hour: "numeric",
                minute: "2-digit",
              })
            }</span>
          </div> */}
          {/* INITIALS  */}
          <div className="admin-order-initial">
            <span>{order.customerInfo.firstName?.trim().charAt(0).toUpperCase()}</span>
            <span>{order.customerInfo.lastName?.trim().charAt(0).toUpperCase()}</span>
          </div>

          {/* CUSTOMER INFO  */}
          <div className="admin-order-customer">
            <span className="admin-order-time-date"> 
              {order.orderedAt?.toDate().toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                hour: "numeric",
                minute: "2-digit",
              })
            }</span>

            <span className="admin-order-customer-main">{order.customerInfo.firstName} {order.customerInfo.lastName}</span>

            <span className="admin-order-num">Order #{order.orderNumber} • {order.cart.length} Drink(s)</span>
          </div>

          {/* STATUS  */}
          <div className="result-status-btn">
            <motion.div   
              className="result-status"
              variants={statusChange}
              animate={order.status === "preparing" ? "preparing" : "completed"}
            >
              <motion.div 
                className="result-status-color"
                variants={statusChangeDot}
                animate={order.status === "preparing" ? "preparing" : "completed"}
              />
    
              <span>{order.status}</span>
            </motion.div>

            <i className="fa-solid fa-ellipsis-vertical"/>
          </div>

        </motion.div>
      ))}
    </motion.div>
  )
}

export default AdminOrderList;