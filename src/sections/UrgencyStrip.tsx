import React, { useEffect, useRef, useState } from 'react';
import { CountdownDisplay } from '../components/CountdownDisplay';
import { useCountdown } from '../hooks/useCountdown';

export const UrgencyStrip: React.FC = () => {
  const time = useCountdown();
  const [cupos] = useState<number>(4);
  const [barWidth, setBarWidth] = useState<number>(0);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (barRef.current) {
        setBarWidth(80);
      }
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="urgency-strip">
      {/* Countdown Block */}
      <div className="urgency-block">
        <div className="urgency-label">La oferta termina en</div>
        <CountdownDisplay time={time} size="large" showLabels={true} />
        <div className="cd-note">Oferta válida hasta el <span>15 de mayo</span> o hasta agotar cupos</div>
      </div>

      <div className="divider"></div>

      {/* Cupos Block */}
      <div className="urgency-block">
        <div className="urgency-label">Disponibilidad esta semana</div>
        
        <div className="cupos-row">
          <div className="pulse-wrap">
            <div className="pulse-ring"></div>
            <div className="pulse-core"></div>
          </div>
          <div>
            <div className="cupos-text">¡Solo quedan <span>{cupos}</span> cupos!</div>
            <div className="cupos-sub">La agenda se está llenando rápido</div>
          </div>
        </div>

        <div className="bar-wrap">
          <div className="bar-labels">
            <span>Cupos ocupados</span>
            <span>80% reservado</span>
          </div>
          <div className="bar-bg">
            <div
              ref={barRef}
              className="bar-fill"
              style={{ width: `${barWidth}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
