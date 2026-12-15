import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Programs } from './components/Programs';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Trainers } from './components/Trainers';
import { Schedule } from './components/Schedule';
import { Membership } from './components/Membership';
import { Testimonials } from './components/Testimonials';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import type { ModalPayload } from './types';

export function App() {
  const [modalPayload, setModalPayload] = useState<ModalPayload | null>(null);

  const handleExplorePrograms = () => {
    document.querySelector('#programs')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#141414] text-[#F5F5F0]">
        <Navbar onJoinClick={() => setModalPayload({ type: 'join' })} />

        <main>
          <Hero
            onExplorePrograms={handleExplorePrograms}
            onTakeTour={() => setModalPayload({ type: 'tour' })}
          />
          <About />
          <Programs
            onSelectProgram={(program) =>
              setModalPayload({ type: 'program', program })
            }
          />
          <WhyChooseUs />
          <Trainers />
          <Schedule
            onBookClass={(session) =>
              setModalPayload({ type: 'class', session })
            }
          />
          <Membership
            onSelectPlan={(plan) =>
              setModalPayload({ type: 'membership', plan })
            }
          />
          <Testimonials />
          <FinalCTA onStartJourney={() => setModalPayload({ type: 'join' })} />
        </main>

        <Footer />

        <BookingModal
          payload={modalPayload}
          onClose={() => setModalPayload(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
