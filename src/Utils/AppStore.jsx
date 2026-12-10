import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "./CartSlice";
import checkoutReducer from "./CheckoutSlice";
import configurationReducer from "./configurationSlice";

const AppStore = configureStore({
  reducer: {
    cart: cartReducer,
    checkout: checkoutReducer,
    configuration: configurationReducer,
  },
});

export default AppStore;