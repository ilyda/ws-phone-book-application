import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux"; 
import App from "./App";
import { WSProvider } from "./store/wsContext"; 
import { store } from "./store"; 

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <WSProvider>
          <App />
        </WSProvider>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
