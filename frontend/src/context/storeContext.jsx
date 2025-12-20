// This code creates a shared storage (called context) so that many components can use the same data without passing it manually through props.

import { createContext, useEffect, useState } from "react";
// It is used to share data globally between components.
// This avoids passing data manually through props again and again.

import { food_list } from "../assets/assets";
export const StoreContext = createContext(null);
// This creates a global storage box called StoreContext.
// null is the default value (used when no provider is found).

const StoreContextProvider = (props) => {
  //This component will provide data to other components.

  const [cartItems, setCartItems] = useState({});
  const addToCart = (itemId) => {
    if (!cartItems[itemId]) {
      setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }
  };

  const removeFromCart = (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        let iteminfo = food_list.find((product) => product._id === item);
        totalAmount += iteminfo.price * cartItems[item];
      }
    }
    return totalAmount;
  };

  const contextValue = {
    food_list,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount
  };
  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;

//StoreContext.Provider → makes data available
//value={contextValue} → the shared data
//{props.children} → all components wrapped inside this provider
