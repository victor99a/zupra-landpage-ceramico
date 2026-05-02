import React, { useState } from 'react';

const faqItems = [
  {
    question: '¿Cuánto tiempo toma el servicio?',
    answer: 'El Top Detailing + Sellado Cerámico toma entre 6 y 8 horas. Puedes dejar tu auto en la mañana y retirarlo en la tarde con total tranquilidad.',
  },
  {
    question: '¿Cómo reservo mi cupo?',
    answer: 'Solo necesitas un abono de $5.000 vía transferencia o link de pago para asegurar tu fecha. Escríbenos por WhatsApp y te enviamos los datos.',
  },
  {
    question: '¿Cuánto dura el sellado cerámico?',
    answer: 'El sellado tiene una duración garantizada de 36 meses con el cuidado adecuado. Te entregamos recomendaciones de mantención al terminar el servicio.',
  },
  {
    question: '¿El precio incluye IVA?',
    answer: 'Sí, todos los precios mostrados ya incluyen IVA. Sin costos ocultos ni sorpresas al momento de pagar.',
  },
  {
    question: '¿Puedo pagar en cuotas?',
    answer: 'Sí. Aceptamos efectivo, transferencia y tarjetas de crédito/débito. Con tarjeta puedes pagar hasta en 12 cuotas, o 3 cuotas sin interés.',
  },
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="faq-bg">
      <div className="section">
        <div className="section-title">Preguntas <span>frecuentes</span></div>
        <div className="section-sub">Todo lo que necesitás saber antes de reservar</div>
        
        <div className="faq-list">
          {faqItems.map((item, idx) => (
            <div 
              key={idx} 
              className={`faq-item ${openIndex === idx ? 'open' : ''}`}
              onClick={() => toggle(idx)}
            >
              <div className="faq-q">
                {item.question}
                <span className="faq-arrow">+</span>
              </div>
              <div className="faq-a">{item.answer}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
