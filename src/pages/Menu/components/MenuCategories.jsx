import { motion } from "motion/react";
import { menuCategory, staggerChildren, staggerContainer } from "../../../animations/motionVariants";

const MenuCategories = ({categories, chosenCategory, setChosenCategory}) => {
  console.log(chosenCategory)
  return(
    <motion.div 
      variants={staggerContainer} 
      className="menu-categories-container"
      initial="hidden"
      animate="visible"
    >
      {categories.map((category) => (
        <motion.div variants={staggerChildren} className="category-card-wrapper">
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
        </motion.div>
       
      ))}
    </motion.div>
  )
}

export default MenuCategories;