import React from 'react';
import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { UrgencyStrip } from './sections/UrgencyStrip';
import { WhatIncludes } from './sections/WhatIncludes';
import { Pricing } from './sections/Pricing';
import { BeforeAfter } from './sections/BeforeAfter';
import { TrustReviews } from './sections/TrustReviews';
import { FAQ } from './sections/FAQ';
import { HowToReserve } from './sections/HowToReserve';
import { CTA } from './sections/CTA';
import { Footer } from './sections/Footer';
import { StickyCTA } from './components/StickyCTA';

const App: React.FC = () => {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <hr className="divider" />
        <UrgencyStrip />
        <hr className="divider" />
        <WhatIncludes />
        <hr className="divider" />
        <Pricing />
        <hr className="divider" />
        <BeforeAfter />
        <hr className="divider" />
        <TrustReviews />
        <hr className="divider" />
        <FAQ />
        <hr className="divider" />
        <HowToReserve />
        <CTA />
        <Footer />
      </main>
      <StickyCTA />
    </div>
  );
};

export default App;
