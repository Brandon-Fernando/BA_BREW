const subtitle = ["2 Shots", "Oat Milk", "Coldfoam"]

const OrderSummaryCard = ({item}) => {

  return(
    <div className="order-summary-card">
      <div className={`sum-drink ${item.menu === "specialty coffees" ? "specialty" : ""}`}>
        <img src={item.menu === "specialty coffees" ? item.shadowSrc : item.imgSrc} alt="Drink" />
      </div>

      <div className="sum-info">
         <span className="sum-info-title">{item.title}</span>

          <p className="sum-customization">
           {Object.values(item.customizations ?? {})
          .filter((value) => value !== "None")
          .join(" • ")}
         </p>
      </div>
    </div>
  )
}

export default OrderSummaryCard;