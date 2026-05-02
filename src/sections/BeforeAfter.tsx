import React from 'react';

export const BeforeAfter: React.FC = () => {
  return (
    <section>
      <div className="section">
        <div className="section-title">Resultados <span>reales</span></div>
        <div className="section-sub">Trabajos realizados por nuestro equipo en Zupra</div>
        
        <div className="before-after-grid">
          <div className="ba-card">
            <div className="ba-placeholder"><span>Foto antes</span></div>
            <div className="ba-label antes">ANTES</div>
          </div>
          
          <div className="ba-card">
            <div className="ba-placeholder"><span>Foto después</span></div>
            <div className="ba-label despues">DESPUÉS</div>
          </div>
        </div>
        
        <div className="ba-note">Reemplaza estos espacios con tus fotos reales de antes/después</div>
      </div>
    </section>
  );
};
