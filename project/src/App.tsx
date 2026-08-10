
import { useCallback, useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { BookingForm } from '@/components/BookingForm';
import { Portfolio } from '@/components/Portfolio';
import { HowItWorks } from '@/components/HowItWorks';
import { Biosafety } from '@/components/Biosafety';
import { Footer } from '@/components/Footer';

export default function App() {
  const [presetStyle, setPresetStyle] = useState<string | null>(null);

  const consumePresets = useCallback(() => {
    setPresetStyle(null);
  }, []);

  return (
    <div className="min-h-screen bg-ink-950">
      <Navbar />

      <main>
        <Hero />
        <Portfolio />
        <HowItWorks />
        <Biosafety />

        <BookingForm
          preselectedStyle={presetStyle}
          onConsumePreset={consumePresets}
        />
      </main>

      <Footer />
    </div>
  );
}
