import React from 'react';
import { WhatsAppButton, PhoneLink } from '../components/WhatsAppButton';

const steps = [
  {
    num: 1,
    title: 'Escríbenos por WhatsApp',
    desc: 'Cuéntanos el tipo de vehículo y la fecha que prefieras.',
  },
  {
    num: 2,
    title: 'Realiza el abono de $5.000',
    desc: 'Vía transferencia o link de pago. Tu cupo queda asegurado.',
  },
  {
    num: 3,
    title: 'Lleva tu auto el día agendado',
    desc: 'Estamos en Paulina 8786, La Cisterna. Te lo devolvemos transformado.',
  },
];

export const HowToReserve: React.FC = () => {
  return (
    <section>
      <div className="section">
        <div className="section-title">¿Cómo <span>reservar</span>?</div>
        <div className="section-sub">Es simple, rápido y sin complicaciones</div>
        
        <div className="steps-list">
          {steps.map((step) => (
            <div key={step.num} className="step-row">
              <div className="step-num">{step.num}</div>
              <div className="step-text">
                <div className="step-title">{step.title}</div>
                <div className="step-sub">
                  {step.num === 3 ? (
                    <>Estamos en <strong>Paulina 8786, La Cisterna</strong>. Te lo devolvemos transformado.</>
                  ) : (
                    step.desc
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <WhatsAppButton text="Estoy listo para reservar" />
        <PhoneLink />
      </div>
    </section>
  );
};
