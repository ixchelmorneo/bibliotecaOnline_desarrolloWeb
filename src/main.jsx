// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/app.css";

import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { BookProvider } from "./context/BookContext";
import { ToastProvider } from "./context/ToastContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <ToastProvider>
    <AuthProvider>
      <BookProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </BookProvider>
    </AuthProvider>
  </ToastProvider>
);
