import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentStep: 0,

  hardware: {
    plan: "",
    cpu: "",
    ram: "",
    storage: "",
    network: "",
    subtotal: 0,
    provisioningTime: "",
  },

  software: {
    operatingSystem: "",
    controlPanel: "",
    controlPanelPrice: 0,
  },

  billingInfo: {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    address: "",
    city: "",
    state: "",
    country: "India",
    zipCode: "",
  },

  documentationInfo: {
    uploaded: false,
    fileName: "",
    verified: false,
  },

  paymentInfo: {},

  verification: {
    status: "pending",
  },
};
const checkoutSlice = createSlice({
  name: "checkout",

  initialState,

  reducers: {
    setCurrentStep: (state, action) => {
      state.currentStep = action.payload;
    },

    updateBillingInfo: (state, action) => {
      state.billingInfo = {
        ...state.billingInfo,
        ...action.payload,
      };
    },
setHardware: (state, action) => {
  state.hardware = {
    ...state.hardware,
    ...action.payload,
  };
},

setSoftware: (state, action) => {
  state.software = {
    ...state.software,
    ...action.payload,
  };
},
    updateDocumentation: (state, action) => {
      state.documentationInfo = {
        ...state.documentationInfo,
        ...action.payload,
      };
    },
setVerificationStatus: (state, action) => {
  state.verification.status = action.payload;
},
    clearCheckout: () => initialState,
  },
});
export const {
  setCurrentStep,
  setHardware,
  setSoftware,
  updateBillingInfo,
  updateDocumentation,
  setVerificationStatus,
  clearCheckout,
} = checkoutSlice.actions;
export default checkoutSlice.reducer;