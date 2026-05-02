import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-logo">Z<span>U</span>PRA</div>
      <div className="footer-logo-sub">PREMIUM CARWASH</div>
      <div className="footer-address">
        Paulina 8786, La Cisterna<br />
        +56 9 5037 0581 · <a href="https://www.zupra.cl" className="footer-link">zupra.cl</a>
      </div>
      <div className="footer-copy">© 2025 Zupra Premium Carwash. Todos los derechos reservados.</div>
    </footer>
  );
};
