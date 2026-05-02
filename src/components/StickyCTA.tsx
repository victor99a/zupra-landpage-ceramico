import React, { useEffect, useState } from 'react';
import { WhatsAppButton } from './WhatsAppButton';

export const StickyCTA: React.FC = () => {
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      const hero = document.querySelector('.hero');
      if (hero) {
        const heroBottom = hero.getBoundingClientRect().bottom;
        setVisible(heroBottom < 0);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="sticky-cta">
      <div className="sticky-inner">
        <WhatsAppButton text="Estoy listo para reservar — 40% OFF" />
      </div>
    </div>
  );
};
