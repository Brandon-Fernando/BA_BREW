import { Outlet } from "react-router-dom";
import "./Layout.css";
import Header from "../Header/Header";
import { useEffect, useState, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { backdropFade } from "../../animations/motionVariants";
import MenuSidebar from "../MenuSidebar/MenuSidebar";
import { useLocation } from "react-router-dom";
import { useLayoutEffect } from "react";
import CartPopup from "../Popup/CartPopup";
import CartSidebar from "../CartSidebar/CartSidebar";

const Layout = () => {
  const location = useLocation();
  const [menuSidebarOpen, setMenuSidebarOpen] = useState(false);
  const [cartPopupOpen, setCartPopupOpen] = useState(false);
  const [cartSidebarOpen, setCartSidebarOpen] = useState(false);
  const [itemImg, setItemImg] = useState("");

  const overlayOpen = Boolean(
    menuSidebarOpen ||
    cartPopupOpen || 
    cartSidebarOpen
  );
  

  // useLayoutEffect(() => {
  //   window.scrollTo(0, 0);
  // }, [location.pathname]);
  useLayoutEffect(() => {
    window.scrollTo({ top: -4, left: 0, behavior: "instant" });
  }, [location.pathname]);

  useEffect(() => {
    if (!overlayOpen) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow =
      document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow =
        previousHtmlOverflow;
    };
  }, [overlayOpen]);

  return(
    <div className="layout">
      {/* {(location.pathname !== "/checkout" || menuSidebarOpen) && (
        <Header 
          menuSidebarOpen={menuSidebarOpen}
          cartSidebarOpen={cartSidebarOpen}
          setMenuSidebarOpen={setMenuSidebarOpen}
          setCartSidebarOpen={setCartSidebarOpen}
        />
      )} */}

         <Header
            // key={location.pathname}
            setCartSidebarOpen={setCartSidebarOpen}
            menuSidebarOpen={menuSidebarOpen}
            setMenuSidebarOpen={setMenuSidebarOpen}
          />
      

      <Outlet 
        context={{
          setCartPopupOpen, 
          overlayOpen, 
          setItemImg
        }}
      />

      <AnimatePresence mode="wait">
        {menuSidebarOpen && (
          <>
            <motion.div 
              className="backdrop"
              onClick={() => setMenuSidebarOpen(false)}
              variants={backdropFade}
              initial="hidden"
              animate="visible"
              exit="exit"
            />

            <MenuSidebar 
              onClose={() => setMenuSidebarOpen(false)}
              onOpenCart={() => setCartSidebarOpen(true)}
            />
          </>
        )}

        {cartSidebarOpen && (
          <>
            <motion.div 
              className="backdrop"
              onClick={() => setCartSidebarOpen(false)}
              variants={backdropFade}
              initial="hidden"
              animate="visible"
              exit="exit"
            />

            <CartSidebar 
              onClose={() => setCartSidebarOpen(false)}
            />
          </>
        )}

        {cartPopupOpen && (
          <>
            <motion.div 
              className="backdrop"
              onClick={() => setCartPopupOpen(false)}
              variants={backdropFade}
              initial="hidden"
              animate="visible"
              exit="exit"
            />

            <CartPopup 
              setCartPopupOpen={setCartPopupOpen}
              setCartSidebarOpen={setCartSidebarOpen}
              itemImg={itemImg}
            />

          </>
        )}
      </AnimatePresence>
     
    </div>
  )
}

export default Layout;
