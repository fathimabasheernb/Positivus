import React, { useState } from 'react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import CtaBanner from './components/CtaBanner';
import CaseStudy from './components/CaseStudy';
import Working from './components/Working';
import TeamSection from './components/TeamSection';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [toastMsg, setToastMsg] = useState('');

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3500);
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white text-[#191A23] selection:bg-[#B9FF66] selection:text-black">

      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#191A23] text-[#B9FF66] border border-[#B9FF66] px-5 py-3 rounded-[14px] shadow-[0_5px_0_#B9FF66] text-sm font-medium">
          {toastMsg}
        </div>
      )}

      <Navbar />

      <main className="w-full max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10">

        <Hero />
        <Services />
        <CtaBanner />
        <CaseStudy />
        <Working />
        <TeamSection onSeeAll={showToast} />
        <Testimonials />
        <Contact onSubmitted={showToast} />

      </main>

      <Footer onSubscribed={showToast} />

    </div>
  );
}