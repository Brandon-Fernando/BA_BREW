import { db } from "../../../../utils/firebase";
import {
  collection,
  addDoc,
  serverTimestamp,
  getDocs,
  updateDoc,
  doc,
  onSnapshot,
  where,
  query,
  orderBy,
} from "firebase/firestore";

const generateOrderNumber = () => {
  return Math.floor(100000 + Math.random() * 900000);
};

export const createOrder = async ({checkoutData, cart, textOpt}) => {

  const orderData = {
    orderNumber: generateOrderNumber(),
    customerInfo: checkoutData, 
    cart: cart, 
    status: "preparing", 
    orderedAt: serverTimestamp(), 
    textOpt: textOpt
  }

  const docRef = await addDoc(collection(db, "orders"), orderData);

  return docRef.id
}

export const getAllOrders = async () => {
  const querySnapshot = await getDocs(collection(db, "orders"));

  return querySnapshot.docs.map((orderDoc) => ({
    id: orderDoc.id, 
    ...orderDoc.data(),
  }))
}

export const updateOrderStatus = async (orderId, orderStatus) => {
  const orderRef = doc(db, "orders", orderId);

  await updateDoc(orderRef, {
    status: orderStatus,
  })
}

// export const subscribeToOrders = (onOrders, onError) => {
//   return onSnapshot(
//     collection(db, "orders"), // Use your actual collection name
//     (snapshot) => {
//       const orders = snapshot.docs.map((doc) => ({
//         ...doc.data(),
//         id: doc.id,
//       }));

//       onOrders(orders);
//     },
//     onError
//   );
// };
export const subscribeToOrders = (onOrders, onError) => {
  const ordersQuery = query(
    collection(db, "orders"),
    orderBy("orderedAt", "desc")
  );

  return onSnapshot(
    ordersQuery,
    (snapshot) => {
      snapshot.docChanges().forEach((change) => {
        console.log("Order change:", change.type, change.doc.id);
      });

      const orders = snapshot.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
      }));

      console.log("Total orders:", orders.length);

      onOrders(orders);
    },
    onError
  );
};

export const subscribeToMyOrders = (onOrders, onError) => {
  const phone = auth.currentUser?.phoneNumber;

  if (!phone) {
    throw new Error("Verify your phone number first.");
  }

  const ordersQuery = query(
    collection(db, "orders"),
    where("customerInfo.phoneNumber", "==", phone)
  );

  return onSnapshot(
    ordersQuery,
    (snapshot) => {
      onOrders(
        snapshot.docs.map((doc) => ({
          ...doc.data(),
          id: doc.id,
        }))
      );
    },
    onError
  );
};

export const searchOrdersByPhone = async (phoneNumber) => {
  const ordersRef = collection(db, "orders");

  const q = query(
    ordersRef,
    where("customerInfo.phoneNumber", "==", phoneNumber)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    ...doc.data(),
    id: doc.id,
  }));
};