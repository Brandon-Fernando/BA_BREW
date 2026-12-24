

const OrderInfoCard = ({order}) => {
  const orderedAt = order.orderedAt?.toDate();
  console.log(order)

  return(
    // <div className="order-info-card">
    //   <span className="order-info-card-title">order #{order.orderNumber}</span>

    //   <div className="track-order-drinks">
    //     {order.cart.map((drink) => (
    //       <div className="track-order-drink">
    //         <div className="track-drink-qty">
    //           {drink.quantity}
    //         </div>

    //         <div className="drink-name-info">
    //           <span className="drink-main-info">{drink.title}</span>
              
    //           <p>
    //             {Object.values(drink.customizations ?? {})
    //               .filter((value) => value !== "None")
    //               .join(" • ")}
    //           </p>
    //         </div>

    //         {/* <span className="order-info-value">x1</span> */}
    //       </div>
    //     ))}
        
    //   </div>

    //   <hr className="track-order-break"/>

    //   <div className="track-customer-info-wrapper">
    //     <div className="track-customer-info">
    //       <span>Customer Name</span>

    //       <span className="order-info-value">{order.customerInfo.firstName} {order.customerInfo.lastName}</span>
    //     </div>

    //     <div className="track-customer-info">
    //       <span>Ordered At</span>

    //       <span className="order-info-value">
    //         {orderedAt?.toLocaleString("en-US", {
    //           month: "short",
    //           day: "numeric",
    //           hour: "numeric",
    //           minute: "2-digit",
    //         })}
    //       </span>
    //     </div>
    //   </div>

    // </div>
    <div className="order-info-card">
      <span className="order-info-number">Order #{order.orderNumber}</span>

      <div className="track-order-cart">
        {order.cart.map((drink) => (
          <div className="track-order-cart-item">
            <div className="track-order-img">
              <img src={drink.img} alt="Drink" className={`${drink.menu === "specialty coffees" ? "track-order-img-specialty" : ""}`}/>
            </div>

            <div className="track-order-drink">
              <span className="drink-main-info">{drink.title}</span>
                
              <p>
                {Object.values(drink.customizations ?? {})
                  .filter((value) => value !== "None")
                  .join(" • ")}
              </p>
            </div>

            <span className="sum-qty">x{drink.quantity}</span>

            
          </div>
        ))}
      </div>

      <div className="track-customer">
        <span className="track-customer-name">Brandon Fernando</span>

        <span>
          {orderedAt?.toLocaleString("en-US", {
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit",
          })}
        </span>
      </div>
    </div>
  )
}

export default OrderInfoCard;