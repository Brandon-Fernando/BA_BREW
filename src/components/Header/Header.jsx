// import "./Header.css";
// import { useLocation, useNavigate, useMatch } from "react-router-dom";
// import { useCart } from "../../context/CartContext";
// import { motion, AnimatePresence } from "motion/react";
// import { enterExitAni, popupScale } from "../../animations/motionVariants";

// const titlesByPath = {
//   "/": "Home",
//   "/menu": "Menu",
//   "/menu/specialty-lattes": "Specialty Lattes",
//   "/cart": "Your Cart",
//   "/checkout": "Checkout",
//   "/track": "Track"
// };

// const Header = ({
//   setMenuSidebarOpen, 
//   setCartSidebarOpen
// }) => {
//   const navigate = useNavigate();
//   const { cart } = useCart();
//   const { pathname } = useLocation();
//   const specialtyMatch = useMatch("/menu/specialty-lattes/*");
//   const titlePath = specialtyMatch ? "/menu/specialty-lattes" : pathname;
//   const title = titlesByPath[titlePath];

//   const segments = pathname.split("/").filter(Boolean);
//   const isSubpage = segments.length > 1;
//   const parentPath = `/${segments.slice(0, -2).join("/")}`;

//   const handleExitCheckout = () => {
//     navigate(-1);
//     setCartSidebarOpen(true);
//   }
  
//   return(
//     <div className="header-container">
//       <div className="header-logo-title-wrapper">
//         <AnimatePresence mode="wait">
//           {pathname !== "/" && (
//             <motion.div
//               key={title}
//               variants={enterExitAni}
//               initial="hidden"
//               animate="visible"
//               exit="exit"
//               className="header-logo-title"
//             >
//               {isSubpage ? (
//                 <div onClick={() => navigate(parentPath)} className="header-btns">
//                   <i className="fa-solid fa-angle-left"/>
//                 </div>
//               ) : (
//                 <motion.img
//                   src="/Logo/SecondaryLogo.png"
//                   alt="Secondary Logo"
//                   className="header-logo"
//                   onClick={() => navigate("/")}
//                 />
//               )}
            


//               <div className="header-break" />
//               <span className="header-title">{title}</span>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>

//       <div className="header-cart-menu">
//         <AnimatePresence mode="wait">
//           {pathname === "/checkout" ? (
//             <motion.div 
//               variants={enterExitAni}
//               initial="hidden"
//               animate="visible"
//               exit="exit"
//             >
//               <div 
//                 className="header-btns"
//                 onClick={() => handleExitCheckout()}
//               >
//                 <i className="fa-solid fa-x"/>
//               </div>
//             </motion.div>
//           ) : (
//             <>
//               <div onClick={() => setCartSidebarOpen(true)} className="header-btns cart-icon-wrapper">
//                 <i className="fa-solid fa-shopping-cart cart-icon"/>
//                 <AnimatePresence initial={false}>
//                   {cart.length > 0 && (
//                     <motion.div
//                       key={cart.length}
//                       className="cart-num"
//                       variants={popupScale}
//                       initial="hidden"
//                       animate="visible"
//                     >
//                       <span>{cart.length}</span>
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </div>

//               <div 
//                 className="header-btns"
//                 onClick={() => setMenuSidebarOpen(true)}
//               >
//                 <i className="fa-solid fa-bars"/>
//               </div>
//             </>
//           )}
          
//         </AnimatePresence>
//       </div>
//     </div>
//   )
 
// }

// export default Header;

import "./Header.css";
import { useLocation, useNavigate, useMatch } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { motion, AnimatePresence } from "motion/react";
import {
  enterExitAni,
  popupScale,
} from "../../animations/motionVariants";

const titlesByPath = {
  "/": "Home",
  "/menu": "Menu",
  "/menu/specialty-lattes": "Specialty Lattes",
  "/menu/classic-coffees": "Classic Coffees",
  "/menu/other-drinks": "Other Drinks",
  "/cart": "Your Cart",
  "/checkout": "Checkout",
  "/track": "Track",
  "/track/:orderId": "Order Details",
  "/admin/signin": "Admin", 
  "/admin/orders": "Admin Orders",
};

const Header = ({
  setMenuSidebarOpen,
  setCartSidebarOpen,
}) => {
  const navigate = useNavigate();
  const { cart } = useCart();
  const { pathname } = useLocation();

  const menuMatch = useMatch("/menu/:menuOption/*");
  const trackOrderMatch = useMatch("/track/:orderId");

  const titlePath = menuMatch
    ? `/menu/${menuMatch.params.menuOption}`
    : trackOrderMatch
    ? "/track/:orderId"
    : pathname;

  const title = titlesByPath[titlePath];

  // BACK BUTTON NAVIGATION
  const segments = pathname.split("/").filter(Boolean);
  const isSubpage = segments.length > 1;

  const parentPath = trackOrderMatch
    ? "/track"
    : `/${segments.slice(0, -2).join("/")}`;

  // EXIT CHECKOUT
  const handleExitCheckout = () => {
    navigate(-1);
    setCartSidebarOpen(true);
  };

  return (
    <div className="header-container">
      {/* LOGO AND TITLE */}
      <div className="header-logo-title-wrapper">
        <AnimatePresence mode="wait">
          {pathname !== "/" && (
            <motion.div
              key={title}
              variants={enterExitAni}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="header-logo-title"
            >
              {isSubpage ? (
                <div
                  onClick={() => navigate(parentPath)}
                  className="header-btns"
                >
                  <i className="fa-solid fa-angle-left" />
                </div>
              ) : (
                <motion.img
                  src="/Logo/SecondaryLogo.svg"
                  alt="Secondary Logo"
                  className="header-logo"
                  loading="eager"
                  fetchPriority="high"  
                  onClick={() => navigate("/")}
                />
              )}

              <div className="header-break" />

              <span className="header-title">
                {title}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* CART AND MENU */}
      <div className="header-cart-menu">
        <AnimatePresence mode="wait">
          {pathname === "/checkout" ? (
            <motion.div
              variants={enterExitAni}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div
                className="header-btns"
                onClick={handleExitCheckout}
              >
                <i className="fa-solid fa-x" />
              </div>
            </motion.div>
          ) : (
            <>
              {/* CART BUTTON */}
              <div
                onClick={() => setCartSidebarOpen(true)}
                className="header-btns cart-icon-wrapper"
              >
                <i className="fa-solid fa-shopping-cart cart-icon" />

                <AnimatePresence initial={false}>
                  {cart.length > 0 && (
                    <motion.div
                      key={cart.length}
                      className="cart-num"
                      variants={popupScale}
                      initial="hidden"
                      animate="visible"
                    >
                      <span>{cart.length}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* MENU BUTTON */}
              <div
                className="header-btns"
                onClick={() => setMenuSidebarOpen(true)}
              >
                <i className="fa-solid fa-bars" />
              </div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Header;