import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState, useCallback, lazy, Suspense } from 'react';
import CustomCursor from './components/CustomCursor';
import LeftStickyBar from './components/LeftStickyBar';

const LandingPage = lazy(() => import('./pages/LandingPage'));
const StoryPage = lazy(() => import('./pages/StoryPage'));
const LeaderboardPage = lazy(() => import('./pages/LeaderboardPage'));
const CompetitionModal = lazy(() => import('./components/CompetitionModal'));

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  const openCompetition = useCallback(() => setModalOpen(true), []);
  const closeCompetition = useCallback(() => setModalOpen(false), []);

  return (
    <BrowserRouter>
      <CustomCursor />
      <LeftStickyBar />
      <div className="md:pl-12">
        <Suspense fallback={<div className="h-screen w-screen flex items-center justify-center bg-[#0A0A0A] text-[#C9A84C]">Loading...</div>}>
          <Routes>
            <Route
              path="/"
              element={<LandingPage onEnterCompetition={openCompetition} />}
            />
            <Route path="/stories/:slug" element={<StoryPage onEnterCompetition={openCompetition} />} />
            <Route path="/leaderboard" element={<LeaderboardPage onEnterCompetition={openCompetition} />} />
          </Routes>
        </Suspense>
      </div>
      {modalOpen && (
        <Suspense fallback={null}>
          <CompetitionModal onClose={closeCompetition} />
        </Suspense>
      )}
    </BrowserRouter>
  );
}

