import { motion } from "motion/react";
import { menuCategory, slideInFromLeft, staggerChildren, staggerContainer } from "../../../animations/motionVariants";

const MenuCategories = ({categories, chosenCategory, setChosenCategory}) => {

  return(
    <div className="menu-categories-container">
      {categories.map((category) => (
        <div className="category-card-wrapper">
          <motion.div
            className="category-card"
            variants={menuCategory}
            initial="inactive"
            animate={chosenCategory === category.key ? "active" : "inactive"}
            onClick={() => setChosenCategory(category.key)}
          >
            <span>{category.label}</span>
            
            <motion.img 
              src={chosenCategory === category.key ? category.lightImg : category.darkImg} 
              alt={category.label} 
              className={`category-img ${category.key}`}
            />
          </motion.div>
        </div>
       
      ))}
    </div>
  )
}

export default MenuCategories;