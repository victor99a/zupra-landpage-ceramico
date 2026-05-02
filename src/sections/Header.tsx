import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div>
          <div className="logo-text">Z<span>U</span>PRA</div>
          <div className="logo-sub">PREMIUM CARWASH</div>
        </div>
        <a 
          href="https://wa.me/56950370581?text=Hola%2C%20quiero%20reservar%20mi%20cupo%20para%20el%20Sellado%20Cer%C3%A1mico%2036%20meses%20con%2040%25%20off"
          className="header-cta"
        >
          Reservar ahora
        </a>
      </div>
    </header>
  );
};
