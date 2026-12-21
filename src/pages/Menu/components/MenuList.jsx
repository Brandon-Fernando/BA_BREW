import { Link } from "react-router-dom";
import Button from "../../../components/Button/Button";
import { AnimatePresence, motion } from "framer-motion";
import { staggerContainer, wrapperSlide, slideInFromRight, slideInFromLeft, staggerChildren } from "../../../animations/motionVariants";
import Specialty from "./Specialty";



const MenuList = ({path, menu}) => {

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
    <AnimatePresence mode="wait">
      <motion.div variants={staggerChildren} initial="hidden" animate="visible" className="menu-list-container" key={path}>
        <div className="drink-menu-card-container">
          {menu.map((drink, index) => (
              <Link
                key={drink.id}
                className={`drink-link ${drink.id}`}
                to={`/menu/${path}/${drink.id}`}
              >
                <div className="drink-card-bg-wrapper">
                  {/* <img src={drink.imgSrc} alt="" className={`drink-imgs ${drink.id}`} /> */}
                  <img
                    src={drink.imgSrc}
                    alt={drink.title}
                    loading={index < 4 ? "eager" : "lazy"}
                    decoding="async"
                    className={`drink-imgs ${drink.id}`}
                  />
                  <div className="drink-card-bg" />
                  {/* <div className={`drink-shadow ${drink.id}`} /> */}
                </div>
                <span className="drink-title">{drink.title}</span>
              </Link>
            ))}
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

export default MenuList;