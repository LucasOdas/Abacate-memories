import { useState } from 'react';
import { TopBar } from './components/TopBar';
import { HeroIgnition } from './components/HeroIgnition';
import { MemoryTimeline } from './components/MemoryTimeline';
import { AbacateStats } from './components/AbacateStats';
import { SurvivalChecklist } from './components/SurvivalChecklist';
import { OwnershipPact } from './components/OwnershipPact';
import { soundEngine } from './utils/soundEngine';

export default function App() {
  const [engineStarted, setEngineStarted] = useState(false);
  const [muted, setMuted] = useState(false);

  const handleToggleMute = () => {
    setMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      return next;
    });
  };

  const handleStartEngine = () => {
    setEngineStarted(true);
  };

  const handleUnlockRequest = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0F140D] text-[#F2F7EE]">
      <TopBar engineStarted={engineStarted} muted={muted} onToggleMute={handleToggleMute} />

      <main>
        <HeroIgnition
          engineStarted={engineStarted}
          muted={muted}
          onToggleMute={handleToggleMute}
          onStartEngine={handleStartEngine}
        />

        <MemoryTimeline unlocked={engineStarted} onUnlockRequest={handleUnlockRequest} />

        {engineStarted && (
          <>
            <AbacateStats />
            <SurvivalChecklist />
            <OwnershipPact />
          </>
        )}
      </main>
    </div>
  );
}
