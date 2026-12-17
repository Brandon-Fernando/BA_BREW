import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { statusChange, statusChangeDot } from "../../../animations/motionVariants";



const SearchResult = ({order}) => {
  // console.log(order)
  const orderedAt = order.orderedAt?.toDate();

  return (
    <Link className="search-result-card" to={`/track/${order.orderNumber}`}>
      {/* HEADER  */}
      <div className="result-header-wrapper">
        <div className="result-header-number">
          <span className="result-header-title">Order #{order.orderNumber}</span>
           <span>
            {orderedAt?.toLocaleString("en-US", {
              month: "short",
              day: "numeric",
              hour: "numeric",
              minute: "2-digit",
            })}
          </span>
          <span>{order.cart.length} Drink(s)</span>
        </div>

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
      </div>

      {/* FOOTER  */}
      <div className="result-footer-wrapper">
        <span className="result-footer-title">{order.customerInfo.firstName} {order.customerInfo.lastName}</span>

        <div className="header-result-btns">
          <i className="fa-solid fa-angle-right"/>
        </div>
      </div>
    </Link>
  )
}

export default SearchResult;