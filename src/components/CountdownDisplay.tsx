import React from 'react';
import { padNumber } from '../hooks/useCountdown';
import type { CountdownTime } from '../types';

interface CountdownDisplayProps {
  time: CountdownTime;
  size?: 'large' | 'small';
  showLabels?: boolean;
}

export const CountdownDisplay: React.FC<CountdownDisplayProps> = ({
  time,
  size = 'large',
  showLabels = true,
}) => {
  const isLarge = size === 'large';
  
  const numStyle: React.CSSProperties = {
    fontFamily: "'Bebas Neue', sans-serif",
    color: isLarge ? 'var(--white)' : 'var(--white)',
    fontSize: isLarge ? '36px' : '18px',
    lineHeight: '1',
    minWidth: isLarge ? '22px' : '22px',
    textAlign: 'center',
    transition: 'transform 0.1s',
  };
  
  const labelStyle: React.CSSProperties = {
    fontSize: isLarge ? '10px' : '9px',
    color: 'var(--gray)',
    letterSpacing: '0.05em',
  };
  
  const unitStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: isLarge ? '4px' : '2px',
  };
  
  const separatorStyle: React.CSSProperties = {
    fontFamily: "'Bebas Neue', sans-serif",
    fontSize: isLarge ? '32px' : '16px',
    color: isLarge ? '#C0C0C0' : 'var(--red)',
    paddingBottom: isLarge ? '18px' : '10px',
    margin: isLarge ? '0' : '0 1px',
  };
  
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: isLarge ? '6px' : '4px', justifyContent: 'center' }}>
      <div style={unitStyle}>
        <div style={numStyle}>{padNumber(time.days)}</div>
        {showLabels && <div style={labelStyle}>días</div>}
      </div>
      <div style={separatorStyle}>:</div>
      <div style={unitStyle}>
        <div style={numStyle}>{padNumber(time.hours)}</div>
        {showLabels && <div style={labelStyle}>horas</div>}
      </div>
      <div style={separatorStyle}>:</div>
      <div style={unitStyle}>
        <div style={numStyle}>{padNumber(time.minutes)}</div>
        {showLabels && <div style={labelStyle}>min</div>}
      </div>
      <div style={separatorStyle}>:</div>
      <div style={unitStyle}>
        <div style={numStyle}>{padNumber(time.seconds)}</div>
        {showLabels && <div style={labelStyle}>seg</div>}
      </div>
    </div>
  );
};
