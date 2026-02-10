import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';

// Components
import Navbar from './components/Navbar';
import AdminRoute from './components/AdminRoute';
import SponsorAds from './components/SponsorAds';

// Pages
import Home from './pages/Home';
import Standings from './pages/Standings';
import Matches from './pages/Matches';
import Teams from './pages/Teams';
import TeamDetails from './pages/TeamDetails';
import MatchDetails from './pages/MatchDetails';
import Seasons from './pages/Seasons';
import SeasonDashboard from './pages/SeasonDashboard';
import JoinLeague from './pages/JoinLeague';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminSeasons from './pages/admin/AdminSeasons';
import AdminSeasonDetails from './pages/admin/AdminSeasonDetails';
import AdminSquad from './pages/admin/AdminSquad';
import AdminTeams from './pages/admin/AdminTeams';
import AdminTeamPlayers from './pages/admin/AdminTeamPlayers';
import AdminMatchDetails from './pages/admin/AdminMatchDetails';
import AdminSettings from './pages/admin/AdminSettings';
import AdminNews from './pages/admin/AdminNews';
import AdminSponsors from './pages/admin/AdminSponsors';
import PlayerDetails from './pages/PlayerDetails';
import News from './pages/News';
import NewsDetails from './pages/NewsDetails';
import FreeAgents from './pages/FreeAgents';

// Helper Components
const NavbarWrapper = () => {
  const location = useLocation();
  if (location.pathname.startsWith('/admin')) return null;
  return <Navbar />;
};

const FooterWrapper = () => {
  const location = useLocation();
  if (location.pathname.startsWith('/admin')) return null;
  return (
    <footer style={{
      padding: '3rem 0',
      borderTop: '1px solid var(--border)',
      background: 'rgba(0,0,0,0.2)',
      marginTop: '2rem'
    }}>
      <div className="container">
        <SponsorAds location="footer" />
        <div style={{
          marginTop: '2rem',
          textAlign: 'center',
          color: 'var(--text-muted)',
          fontSize: '0.9rem'
        }}>
          &copy; {new Date().getFullYear()} Liga Profesional BCL | Fútbol 7 Badajoz
        </div>
      </div>
    </footer>
  );
};

const App = () => {
  return (
    <HelmetProvider>
      <Router>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <NavbarWrapper />
          <main style={{ flex: 1, padding: '2rem 0' }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/seasons" element={<Seasons />} />
              <Route path="/season/:id" element={<SeasonDashboard />} />
              <Route path="/join" element={<JoinLeague />} />
              <Route path="/standings" element={<Standings />} />
              <Route path="/matches" element={<Matches />} />
              <Route path="/match/:id" element={<MatchDetails />} />
              <Route path="/teams" element={<Teams />} />
              <Route path="/team/:id" element={<TeamDetails />} />
              <Route path="/player/:id" element={<PlayerDetails />} />
              <Route path="/news" element={<News />} />
              <Route path="/news/:id" element={<NewsDetails />} />
              <Route path="/market" element={<FreeAgents />} />

              {/* Admin Routes */}
              <Route path="/admin" element={<AdminLogin />} />
              <Route element={<AdminRoute />}>
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/seasons" element={<AdminSeasons />} />
                <Route path="/admin/season/:id" element={<AdminSeasonDetails />} />
                <Route path="/admin/season/:id/team/:teamId" element={<AdminSquad />} />
                <Route path="/admin/teams" element={<AdminTeams />} />
                <Route path="/admin/team/:id/players" element={<AdminTeamPlayers />} />
                <Route path="/admin/match/:id" element={<AdminMatchDetails />} />
                <Route path="/admin/settings" element={<AdminSettings />} />
                <Route path="/admin/news" element={<AdminNews />} />
                <Route path="/admin/sponsors" element={<AdminSponsors />} />
              </Route>
            </Routes>
          </main>
          <FooterWrapper />
        </div>
      </Router>
    </HelmetProvider>
  );
};

export default App;
