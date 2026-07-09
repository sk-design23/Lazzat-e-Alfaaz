import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState, useCallback } from 'react';
import LandingPage from './pages/LandingPage';
import StoryPage from './pages/StoryPage';
import LeaderboardPage from './pages/LeaderboardPage';
import CompetitionModal from './components/CompetitionModal';
import CustomCursor from './components/CustomCursor';
import LeftStickyBar from './components/LeftStickyBar';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  const openCompetition = useCallback(() => setModalOpen(true), []);
  const closeCompetition = useCallback(() => setModalOpen(false), []);

  return (
    <BrowserRouter>
      <CustomCursor />
      <LeftStickyBar />
      <div className="md:pl-12">
        <Routes>
          <Route
            path="/"
            element={<LandingPage onEnterCompetition={openCompetition} />}
          />
          <Route path="/stories/:slug" element={<StoryPage onEnterCompetition={openCompetition} />} />
          <Route path="/leaderboard" element={<LeaderboardPage onEnterCompetition={openCompetition} />} />
        </Routes>
      </div>
      {modalOpen && <CompetitionModal onClose={closeCompetition} />}
    </BrowserRouter>
  );
}

