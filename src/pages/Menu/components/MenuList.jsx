import { Link } from "react-router-dom";
import Button from "../../../components/Button/Button";
import { motion } from "framer-motion";
import { staggerContainer, wrapperSlide, slideInFromRight, slideInFromLeft } from "../../../animations/motionVariants";
import Specialty from "./Specialty";

const temp = [1, 2, 3, 4]

const MenuList = ({coffeePath, menu}) => {

  if(coffeePath === "specialty-coffees"){
    return(
      <Specialty coffeePath={coffeePath} menu={menu}/>
    )
  }

  return (
    // <motion.div 
    //   className="menu-list-container"
    //   variants={staggerContainer}
    //   initial="hidden"
    //   animate="visible"
    // >
    //   {menu.map((drink, index) => (
    //     <Link className="drink-link" to={`/menu/${coffeePath}/${drink.id}`}>
    //       <motion.div 
    //         className={`drink-card-wrapper ${index % 2 === 1 ? "reverse" : ""}`}
    //         variants={wrapperSlide}
    //       >
    //         <motion.img 
    //           variants={index % 2 === 1 ? slideInFromRight : slideInFromLeft} 
    //           src="/Coffee.png" 
    //           alt="coffee" 
    //           className="coffee-img"
    //         />

    //         <motion.div
    //          className="drink-title-button"
    //          variants={index % 2 === 1 ? slideInFromLeft: slideInFromRight}
    //         >

    //           <div className="view-btn-wrapper">
    //             <i className="fa-solid fa-angle-right"/>
    //           </div>
    //           <span className="drink-title">{drink.title}</span>

    //           {/* <div className="view-button-wrapper">
    //             <button className="view-button">view</button>
    //           </div> */}
              
    //         </motion.div>
    //       </motion.div>
    //     </Link>
    //   ))}
    // </motion.div>

    <motion.div className="menu-list-container">

    </motion.div>
  )
}

export default MenuList;