import React from 'react';

const includes = [
  {
    icon: 'check',
    title: 'Limpieza detallada + descontaminación exterior',
    description: 'Eliminamos todo residuo, barro y contaminante de la carrocería.',
  },
  {
    icon: 'clock',
    title: 'Corrección de rayas + abrillantado "efecto top 10"',
    description: 'Pulido profesional que devuelve el brillo original de la pintura.',
  },
  {
    icon: 'shield',
    title: 'Sellado cerámico 36 meses en toda la carrocería',
    description: 'Pintura, ópticos y plásticos exteriores.',
  },
];

const renderIcon = (iconName: string) => {
  switch(iconName) {
    case 'check':
      return (
        <svg viewBox="0 0 24 24" width="14" height="14" stroke="var(--blue)" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      );
    case 'clock':
      return (
        <svg viewBox="0 0 24 24" width="14" height="14" stroke="var(--blue)" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v4l3 3" />
        </svg>
      );
    case 'shield':
      return (
        <svg viewBox="0 0 24 24" width="14" height="14" stroke="var(--blue)" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      );
    default:
      return null;
  }
};

export const WhatIncludes: React.FC = () => {
  return (
    <section>
      <div className="section">
        <div className="section-title">¿Qué <span>incluye</span>?</div>
        <div className="section-sub">Un servicio completo, de principio a fin</div>
        
        <div className="includes-list">
          {includes.map((item, index) => (
            <div key={index} className="inc-item">
              <div className="inc-icon">
                {renderIcon(item.icon)}
              </div>
              <div className="inc-text">
                <strong>{item.title}</strong>
                {item.description}
              </div>
            </div>
          ))}
        </div>

        {/* Bonus Box */}
        <div className="bonus-box">
          <div className="bonus-icon">🎁</div>
          <div style={{ width: '100%' }}>
            <div className="bonus-title">Cortesía Zupra incluida — todo con 0% de costo extra</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' }}>
              {[
                { service: 'Limpieza e hidratación del interior', price: '$19.990' },
                { service: 'Sellado de vidrios', price: '$34.990' },
                { service: 'Sellado de llantas y neumáticos', price: '$19.990' },
              ].map((item, idx) => (
                <div key={idx}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="bonus-text">{item.service}</span>
                    <span className="bonus-text" style={{ textDecoration: 'line-through', marginLeft: '10px', whiteSpace: 'nowrap' }}>
                      {item.price}
                    </span>
                  </div>
                  {idx < 2 && <div style={{ height: '0.5px', background: 'rgba(180,140,0,0.2)', marginTop: '8px' }} />}
                </div>
              ))}
              <div style={{ height: '0.5px', background: 'rgba(180,140,0,0.2)' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="bonus-title">Total cortesía</span>
                <span className="bonus-title">$74.970 GRATIS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
