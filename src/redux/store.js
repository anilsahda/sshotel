import { createStore } from "redux";
import reducer from "./reducer";
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";


const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});

export default store