import { motion } from "motion/react";
import { useState } from "react";
import { backgroundFade, buttonComplete, popupScale, statusChange, statusChangeDot} from "../../../animations/motionVariants";


const AdminSidebar = ({selectedOrderId, order}) => {
  if(selectedOrderId === null){
    return(
      <div className="admin-sidebar-empty-state">
        <img src="/Checkout/checkout-popup-illustration.png" alt="" />
      </div>
    )
  }


  const ORDER_SUB_INFO = [
    { label: "Order No.", value: order.orderNumber },
    { label: "Status", value: order.status }, 
    { label: "Phone No.", value: order.customerInfo.phoneNumber}
  ];

  const [completedByItem, setCompletedByItem] = useState({});
  const [isConfirm, setIsConfirm] = useState(false);

  const totalDrinks = order.cart.reduce(
    (total, item) => total + Number(item.quantity),
    0
  );

  const completedDrinks = order.cart.reduce(
    (total, item) =>
      total + Math.min(completedByItem[item.cartItemId] ?? 0, Number(item.quantity)),
    0
  );

  const remainingDrinks = totalDrinks - completedDrinks;

  function markOneComplete(item) {
    const quantity = Number(item.quantity);
    const id = item.cartItemId;

    setCompletedByItem((previous) => ({
      ...previous,
      [id]: (previous[id] ?? 0) >= quantity ? 0 : quantity,
    }));
  }


  return(
    <>
      {/* HEADER  */}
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
      <span className="sidebar-flname first">{order.customerInfo.firstName} {order.customerInfo.lastName}</span>
      {/* <span className="sidebar-flname">{order.customerInfo.lastName}</span> */}

      <div className="order-sub-info">
        {ORDER_SUB_INFO.map((info) => (
          <div className="sub-info">
            <span className="info-label">{info.label}</span>
            <span className="info-val">{info.value}</span>
          </div>
        ))}
      </div>

      {/* ORDER ITEMS  */}
      <div className="sidebar-order-items">
        {order.cart.map((item) => {
          const isComplete = (completedByItem[item.cartItemId] ?? 0) > 0;

          return(
            <motion.div 
              className="sidebar-order-card"
              onClick={() => markOneComplete(item)}
              whileTap={{scale: 0.9}}
            >
              <div className="sidebar-card-header">
                <div className="sidebar-card-qty">
                  {item.quantity}
                </div>

                <span>{item.title}</span>

                <motion.div 
                  className="sidebar-card-toggle"
                  variants={backgroundFade}
                  animate={!isComplete ? "hidden" : "visible"}
                >
                  {isComplete && (
                    <motion.i 
                      className="fa-solid fa-check"
                      variants={popupScale}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                    />
                  )}
                </motion.div>
              </div>

              {/* CUSTOMIZATIONS  */}
              <div className="sidebar-card-cust">
                {Object.entries(item.customizations ?? {}).map(
                  ([name, value]) => (
                    <div key={name} className="customization-card">
                      <span className="cust-name">{name}</span>
                      <span className="cust-val">{value}</span>
                    </div>
                  )
                )}
              </div>
            </motion.div>
          )
        })}
      </div>


      {/* FOOTER  */}
      <div className="admin-sidebar-footer">
        {isConfirm ? (
          <div>
          </div>
        ) : (
          <motion.button 
            className="admin-sidebar-btn"
            variants={buttonComplete}
            animate={completedDrinks === totalDrinks ? "complete" : "incomplete"}
          >
            {completedDrinks === totalDrinks ? (
              <span>Complete Order</span>
            ) : (
              <span>{completedDrinks} / {totalDrinks} Completed</span>
            )}
          </motion.button>
        )}
        
      </div>
    </>
  )
}

export default AdminSidebar;