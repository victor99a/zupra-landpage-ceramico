import React from 'react';
import { WhatsAppButton, PhoneLink } from '../components/WhatsAppButton';

export const CTA: React.FC = () => {
  return (
    <div className="cta-final-bg">
      <div className="cta-final-box">
        <div className="cta-title">¿Esperando más?<br/>Los cupos se acaban.</div>
        <div className="cta-sub">Cuando se llenen, el descuento desaparece. Sin excepciones.</div>

        <div className="cta-warn">
          <div className="cta-warn-dot"></div>
          <div className="cta-warn-text">Solo quedan <strong>4</strong> cupos con 40% off. Oferta válida hasta el 15 de mayo.</div>
        </div>

        <WhatsAppButton text="Estoy listo para reservar" />
        <PhoneLink />
      </div>
    </div>
  );
};
