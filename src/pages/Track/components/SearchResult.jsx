import { Link } from "react-router-dom";


const SearchResult = ({order}) => {
  // console.log(order)
  const orderedAt = order.orderedAt?.toDate();

  return (
    <Link className="search-result-card" to={`/track/${order.orderNumber}`}>
      {/* HEADER  */}
      <div className="search-result-header">
        <div className="result-name-wrapper">
          <div className="result-initials">
            <span>{order.customerInfo.firstName[0]}{order.customerInfo.lastName[0]}</span>
          </div>

          <div className="result-name-info">
            <span className="result-name-title">{order.customerInfo.firstName} {order.customerInfo.lastName}</span>

             <span>Order #{order.orderNumber} • {order.cart.length} Drink(s)</span>
          </div>
        </div>

        <div className="result-status">
          <div className="result-status-color"/>

          <span>{order.status}</span>
        </div>
      </div>

      {/* TIME / BUTTON  */}
      <div className="result-time-button">
        <div className="result-time">
          <i className="fa-solid fa-clock"/>

          <span>
            {orderedAt?.toLocaleString("en-US", {
              month: "short",
              day: "numeric",
              hour: "numeric",
              minute: "2-digit",
            })}
          </span>
        </div>

        <div className="result-button">
          <i className="fa-solid fa-angle-right"/>
        </div>
      </div>
      
    </Link>
  )
}

export default SearchResult;