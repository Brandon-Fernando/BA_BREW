// import { useState, useEffect } from "react";
// import SearchResult from "./components/SearchResult";
// import "./Track.css";
// import { subscribeToOrders } from "../Checkout/components/orderService";
// import { motion } from "motion/react";
// import { staggerContainer, staggerChildren } from "../../animations/motionVariants";

// const Track = () => {
//   const [orders, setOrders] = useState([]);
//   // const [searchedOrders, setSearchedOrders] = useState([]);
//   // const [phoneNumber, setPhoneNumber] = useState("");
//   const [phoneNumber, setPhoneNumber] = useState(
//   () => sessionStorage.getItem("trackPhoneNumber") ?? ""
// );

// const handleChange = (event) => {
//   const number = event.target.value;
//   setPhoneNumber(number);
//   sessionStorage.setItem("trackPhoneNumber", number);
// };

// const [searchedPhoneNumber, setSearchedPhoneNumber] = useState(
//   () => sessionStorage.getItem("trackSearchedPhoneNumber") ?? ""
// );

// const searchedOrders = searchedPhoneNumber
//   ? orders.filter(
//       (order) => order.customerInfo.phoneNumber === searchedPhoneNumber
//     )
//   : [];

// const handleSearchOrders = (number) => {
//   setSearchedPhoneNumber(number);
//   sessionStorage.setItem("trackSearchedPhoneNumber", number);
// };

// //  const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const unsubscribe = subscribeToOrders(
//       (latestOrders) => {
//         setOrders(latestOrders);
//         // setLoading(false);
//       },
//       (err) => {
//         console.error("Failed to listen for orders:", err);
//         // setLoading(false);
//       }
//     );

//     return unsubscribe;
//   }, []);

//   // const handleSearchOrders = (number) => {
//   //   setSearchedOrders(
//   //     orders.filter((order) => order.customerInfo.phoneNumber === number)
//   //   );
//   // };

//   // const handleChange = (event) => {
//   //   setPhoneNumber(event.target.value)
//   // }


//   return(
//     <div className="track-container">
//       {/* SEARCHBAR  */}
//       <div className="search-wrapper">
//         <span className="search-title">enter your phone number</span>

//         <div className="searchbar-wrapper">
//           {/* SEARCHBAR  */}
//           <div className="searchbar">
//             <i className="fa-solid fa-phone"/>

//             <input
//               type="tel"
//               inputMode="numeric"
//               className="searchbar-input"
//               value={phoneNumber}
//               onChange={handleChange}
//             />

            
//           </div>
//         </div>

//         <button 
//           className="search-btn button red"
//           onClick={() => handleSearchOrders(phoneNumber)}
//         >
//           {/* <span className="button-spinner" aria-hidden="true"/>
//           {loading ? (
//             <span className="button-spinner" aria-hidden="true" />
//           ) : (
//             <span className="search">Search</span>
//           )} */}
//           Search
//         </button>
//       </div>


//       {/* RESULTS  */}
//       {searchedOrders.length > 0 && (
//         <motion.div 
//           className="search-results-wrapper"
//           variants={staggerContainer}
//           initial="hidden"
//           animate="visible"
//         >
//           <motion.span variants={staggerChildren} className="search-results-title">Results</motion.span>

//           {searchedOrders.map((order) => (
//             <motion.div variants={staggerChildren}>
//               <SearchResult 
//                 order={order}
//                 key={order.orderNumber}
//               />
//             </motion.div>
//           ))}
          
          
//         </motion.div>
//       )}
      
//     </div>
//   )
// }

// export default Track;
import { useState, useEffect } from "react";
import SearchResult from "./components/SearchResult";
import "./Track.css";
import { searchOrdersByPhone } from "../Checkout/components/orderService";
import { motion } from "motion/react";
import {
  staggerContainer,
  staggerChildren,
} from "../../animations/motionVariants";

const Track = () => {
  const [searchedOrders, setSearchedOrders] = useState([]);

  const [phoneNumber, setPhoneNumber] = useState(
    () => sessionStorage.getItem("trackPhoneNumber") ?? ""
  );

  const [searchedPhoneNumber, setSearchedPhoneNumber] = useState(
    () => sessionStorage.getItem("trackSearchedPhoneNumber") ?? ""
  );

  const [loading, setLoading] = useState(
    () => Boolean(searchedPhoneNumber)
  );

  const [error, setError] = useState("");
  const [searchCount, setSearchCount] = useState(0);

  // HANDLE INPUT CHANGE
  const handleChange = (event) => {
    const number = event.target.value;

    setPhoneNumber(number);
    sessionStorage.setItem("trackPhoneNumber", number);
  };

  // HANDLE SEARCH BUTTON
  const handleSearchOrders = () => {
    const number = phoneNumber.trim();

    if (!number || loading) return;

    setLoading(true);
    setError("");
    setSearchedOrders([]);
    setSearchedPhoneNumber(number);
    setSearchCount((prev) => prev + 1);

    sessionStorage.setItem("trackSearchedPhoneNumber", number);
  };

  // SEARCH DIRECTLY FROM FIRESTORE
  useEffect(() => {
    if (!searchedPhoneNumber) return;

    let cancelled = false;

    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError("");

        const orders = await searchOrdersByPhone(
          searchedPhoneNumber
        );

        if (!cancelled) {
          setSearchedOrders(orders);
        }
      } catch (err) {
        if (!cancelled) {
          console.error("Failed to search orders:", err);
          setError("Unable to load orders. Please try again.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchOrders();

    return () => {
      cancelled = true;
    };
  }, [searchedPhoneNumber, searchCount]);

  return (
    <div className="track-container">
      {/* SEARCHBAR */}
      <div className="search-wrapper">
        <span className="search-title">
          enter your phone number
        </span>

        <div className="searchbar-wrapper">
          <div className="searchbar">
            <i className="fa-solid fa-phone" />

            <input
              type="tel"
              inputMode="numeric"
              className="searchbar-input"
              value={phoneNumber}
              onChange={handleChange}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  handleSearchOrders();
                }
              }}
            />
          </div>
        </div>

        <button
          className="search-btn button red"
          onClick={handleSearchOrders}
          disabled={loading || !phoneNumber.trim()}
        >
          {loading ? (
            <span
              className="button-spinner"
              aria-hidden="true"
            />
          ) : (
            <span className="search">Search</span>
          )}
        </button>
      </div>

      {/* ERROR */}
      {error && (
        <span className="search-error">
          {error}
        </span>
      )}

      {/* NO RESULTS */}
      {!loading &&
        !error &&
        searchedPhoneNumber &&
        searchedOrders.length === 0 && (
           <motion.div
            className="empty-cart-wrapper"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.img variants={staggerChildren} src="/States/Empty-State.png" alt="Empty" className="empty-cart"/>

            <div className="empty-cart-msg">
              <motion.span variants={staggerChildren} className="msg-title">No Orders Found</motion.span>
              <motion.span variants={staggerChildren} className="msg-subtitle">Try searching another number.</motion.span>
            </div>
          </motion.div>
        )}

      {/* RESULTS */}
      {!loading && searchedOrders.length > 0 && (
        <motion.div
          className="search-results-wrapper"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.span
            variants={staggerChildren}
            className="search-results-title"
          >
            Results
          </motion.span>

          {searchedOrders.map((order) => (
            <motion.div
              key={order.id}
              variants={staggerChildren}
            >
              <SearchResult order={order} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default Track;