import { motion } from "motion/react";
import { useState } from "react";
import { backgroundFade, staggerContainer, staggerChildren, buttonComplete, popupScale, statusChange, statusChangeDot} from "../../../animations/motionVariants";
import { updateOrderStatus } from "../../Checkout/components/orderService";
const customizationOrder = [
  "type",
  "shot options",
  "dairy",
  "cold foam",
  "whipped cream", 
  "splash of milk"
];

const AdminSidebar = ({selectedOrderId, order}) => {
  if(selectedOrderId === null){
    return(
      <motion.div
          className="empty-cart-wrapper"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.img variants={staggerChildren} src="/Checkout/Checkout-Popup-Illustration.png" alt="Empty" className="empty-cart"/>

          <div className="empty-cart-msg">
            <motion.span variants={staggerChildren} className="msg-title">no order selected</motion.span>
            <motion.span variants={staggerChildren} className="msg-subtitle">Please select an order.</motion.span>
          </div>
        </motion.div>
    )
  }

  console.log(order)

  const ORDER_SUB_INFO = [
    { label: "Order No.", value: order.orderNumber },
    { label: "Ordered At", value: order.orderedAt?.toDate().toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                // year: "numeric",
                hour: "numeric",
                minute: "2-digit",
              }) }, 
    { label: "Phone No.", value: order.customerInfo.phoneNumber}, 
    { label: "Opt In", value: order.optText ? "Yes" : "No"}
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

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function completeOrder() {
    if (
      completedDrinks !== totalDrinks ||
      totalDrinks === 0 ||
      saving ||
      order.status === "completed"
    ) return;

    setSaving(true);
    setError("");

    try {
      await updateOrderStatus(order.id, "completed");
    } catch (err) {
      console.error(err);
      setError("Could not complete the order.");
    } finally {
      setSaving(false);
    }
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
            >
              <div className="sidebar-card-header">
                <div className="sidebar-card-qty">
                  {item.quantity}
                </div>

                <span>{item.title}</span>

                <motion.div 
                  className="sidebar-card-toggle"
                  variants={backgroundFade}
                  onClick={() => markOneComplete(item)}
                  whileTap={{scale: 0.9}}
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
                {Object.entries(item.customizations ?? {})
                  .sort(([a], [b]) => {
                    const indexA = customizationOrder.indexOf(a);
                    const indexB = customizationOrder.indexOf(b);

                    return (
                      (indexA === -1 ? Infinity : indexA) -
                      (indexB === -1 ? Infinity : indexB)
                    ) || a.localeCompare(b);
                  })
                  .map(([name, value]) => (
                    <div key={name} className="customization-card">
                      <span className="cust-name">{name}</span>
                      <span className="cust-val">{value}</span>
                    </div>
                  ))}
              </div>
            </motion.div>
          )
        })}
      </div>


      {/* FOOTER  */}
      <div className="admin-sidebar-footer">
        {saving ? (
          <div className="order-completed-saving">
            <span>Saving...</span>
          </div>
        ) : order.status === "completed" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="order-completed-saving"
          >
            <i className="fa-solid fa-check"/>
            <span>Order Complete</span>
          </motion.div>
        ) : (
          <motion.button
            className="admin-sidebar-btn"
            variants={buttonComplete}
            animate={
              completedDrinks === totalDrinks
                ? "complete"
                : "incomplete"
            }
            disabled={completedDrinks !== totalDrinks || !totalDrinks}
            onClick={completeOrder}
          >
            {completedDrinks === totalDrinks ? (
              <span>Complete Order</span>
            ) : (
              <span>
                {completedDrinks} / {totalDrinks} Completed
              </span>
            )}
          </motion.button>
        )}

        {error && <span role="alert">{error}</span>}
      </div>
    </>
  )
}

export default AdminSidebar;