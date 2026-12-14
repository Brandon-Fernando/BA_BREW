import { motion } from "motion/react";
import { menuCategory, slideInFromLeft, staggerChildren, staggerContainer } from "../../../animations/motionVariants";

const MenuCategories = ({categories, chosenCategory, setChosenCategory}) => {
  console.log(chosenCategory)
  return(
    <motion.div 
      variants={slideInFromLeft} 
      className="menu-categories-container"
      initial="hidden"
      animate="visible"
    >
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
    </motion.div>
  )
}

export default MenuCategories;