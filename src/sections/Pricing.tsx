import React from 'react';
import type { PriceItem } from '../types';

const prices: PriceItem[] = [
  { type: 'Hatchback', price: 149990, originalPrice: 249983 },
  { type: 'Sedán', price: 169990, originalPrice: 283317, featured: true },
  { type: 'SUV', price: 199990, originalPrice: 333317 },
  { type: 'Oversize', price: 229990, originalPrice: 383317 },
];

export const Pricing: React.FC = () => {
  return (
    <div className="prices-bg">
      <div className="section">
        <div className="section-title">Precios con <span>40% off</span></div>
        <div className="section-sub">Todos los valores incluyen IVA</div>
        
        <div className="price-grid">
          {prices.map((item, index) => (
            <div
              key={index}
              className={`price-card ${item.featured ? 'featured' : ''}`}
            >
              {item.featured && (
                <div className="price-card-pop">Más pedido</div>
              )}
              <div className="price-type">{item.type}</div>
              <div className="price-val">${item.price.toLocaleString('es-CL')}</div>
              <div className="price-orig">${item.originalPrice.toLocaleString('es-CL')}</div>
            </div>
          ))}
        </div>

        <div className="payment-note">
          <div className="payment-icon">💳</div>
          <div>
            Paga con efectivo, transferencia o tarjeta.<br />
            Hasta <strong>12 cuotas</strong> / <strong>3 cuotas sin interés</strong>.
          </div>
        </div>
      </div>
    </div>
  );
};
