// src/components/Footer.jsx
import React from "react";
import "./Footer.css"; // Crea este archivo si no existe

export default function Footer() {
  return (
     <footer className="footer">
      <div className="footer__container">
        <div className="footer__content">
          <p className="footer__copyright">
            © {new Date().getFullYear()} Biblioteca Online. Proyecto para Desarrollo Web Integral.
          </p>
       <p className="footer__credits">
            Desarrollado con React y OpenLibrary API
          </p>
        </div>
      </div>
    </footer>
  );
}