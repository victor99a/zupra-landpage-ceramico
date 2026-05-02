import React from 'react';
import { CountdownDisplay } from '../components/CountdownDisplay';
import { WhatsAppButton, PhoneLink } from '../components/WhatsAppButton';
import { useCountdown } from '../hooks/useCountdown';

export const Hero: React.FC = () => {
  const time = useCountdown();
  
  return (
    <section className="hero">
      <div className="hero-img-wrap">
        <img 
          src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=900&q=80&auto=format&fit=crop" 
          alt="Sellado cerámico antes y después"
        />
        <div className="hero-img-overlay" />
      </div>
      
      <div className="hero-body">
        <div className="hero-tag">
          <div className="dot" />
          Solo 4 cupos disponibles esta semana
        </div>
        
        <div className="mini-cd">
          <span className="mini-cd-label">Oferta termina en:</span>
          <CountdownDisplay time={time} size="small" showLabels={true} />
        </div>
        
        <h1 className="hero-title">Sellado<br/><span>Cerámico</span><br/>36 Meses</h1>
        
        <p className="hero-subtitle">
          Top Detailing profesional + sellado cerámico de larga duración. Protege tu auto como nunca antes.
        </p>
        
        <div className="price-row">
          <span className="price-from">desde</span>
          <span className="price-main">$149.990</span>
          <span className="price-badge">40% OFF</span>
          
          <div className="vis-inline">
            <div>
              <div className="vis-inline-num">143</div>
              <div className="vis-inline-lbl">vieron hoy</div>
            </div>
          </div>
        </div>
        
        <WhatsAppButton text="Estoy listo para reservar" />
        <PhoneLink />
      </div>
    </section>
  );
};
