import { Link } from "react-router-dom";


const SearchResult = () => {
  // console.log(order)
  // const orderedAt = order.orderedAt?.toDate();

  return (
    // <Link to={`/track/${order.orderNumber}`} className="search-result-card">
    //   {/* NAME / STATUS  */}
    //   <div className="search-name-status">
    //     <span>{order.customerInfo.firstName} {order.customerInfo.lastName}</span>

    //     <div className="search-status">
    //       <span>{order.status}</span>
    //     </div>
    //   </div>

    //   {/* ORDER NUMBER / NUM DRINKS  */}
    //   <div className="search-order-info">
    //     <span>Order #{order.orderNumber} • {order.cart.length} Drink(s)</span>
    //   </div>

    //   {/* TRACK BUTTON  */}
    //   <div className="search-track-btn">
    //     <div className="track-date">
    //       <i className="fa-solid fa-clock"/>

    //       <span>
    //         {orderedAt?.toLocaleString("en-US", {
    //           month: "short",
    //           day: "numeric",
    //           hour: "numeric",
    //           minute: "2-digit",
    //         })}
    //       </span>
    //     </div>

    //     <div className="track-btn-wrapper">
    //       <button className="track-btn button red">
    //         track
    //       </button>
    //     </div>
    //   </div>
    // </Link>
    <Link className="search-result-card" >
      {/* HEADER  */}
      <div className="search-result-header">
        <div className="result-name-wrapper">
          <div className="result-initials">
            <span>BF</span>
          </div>

          <div className="result-name-info">
            <span className="result-name-title">Brandon Fernando</span>

             <span>Order #671738 • 2 Drink(s)</span>
          </div>
        </div>

        <div className="result-status">
          <div className="result-status-color"/>

          <span>Preparing</span>
        </div>
      </div>

      {/* TIME / BUTTON  */}
      <div className="result-time-button">
        <div className="result-time">
          <i className="fa-solid fa-clock"/>

          <span>Nov 23, 11:11 AM</span>
        </div>

        <div className="result-button">
          <i className="fa-solid fa-angle-right"/>
        </div>
      </div>
      
    </Link>
  )
}

export default SearchResult;