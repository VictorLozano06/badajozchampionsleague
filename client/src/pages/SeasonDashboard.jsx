import React, { useEffect, useState } from 'react';
import { useParams, Link, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { Trophy, Calendar, Users, Activity } from 'lucide-react';
import Standings from '../pages/Standings';
import Matches from '../pages/Matches';
import Teams from '../pages/Teams';
import Bracket from '../components/Bracket';
import SponsorAds from '../components/SponsorAds';

// Scorers Component Internal
const Scorers = ({ seasonId }) => {
    const [scorers, setScorers] = useState([]);
    useEffect(() => {
        fetch(`api/scorers.php?season_id=${seasonId}`)
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) {
                    setScorers(data);
                } else {
                    console.error("Formato inválido:", data);
                    setScorers([]);
                }
            })
            .catch(err => {
                console.error(err);
                setScorers([]);
            });
    }, [seasonId]);

    return (
        <div className="card">
            <h2 style={{ marginBottom: '1.5rem' }}>Máximos Goleadores</h2>
            {scorers.length === 0 ? (
                <p className="text-muted" style={{ textAlign: 'center', padding: '2rem' }}>
                    Aún no hay registros de goles en esta temporada.
                </p>
            ) : (
                <div className="table-responsive">
                    <table className="data-table">
                        <thead><tr><th>#</th><th>Jugador</th><th>Equipo</th><th style={{ textAlign: 'center' }}>Goles</th></tr></thead>
                        <tbody>
                            {scorers.map((s, i) => (
                                <tr key={i}>
                                    <td style={{ fontWeight: 'bold', color: 'var(--primary)' }}>{i + 1}</td>
                                    <td>
                                        <Link to={`/player/${s.id_jugador}`} style={{ color: 'inherit', textDecoration: 'none', fontWeight: '500' }} className="hover-primary">
                                            {s.nombre} {s.apellido}
                                        </Link>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                            <img src={s.escudo_url} width="20" height="20" alt="" onError={(e) => e.target.style.display = 'none'} /> {s.equipo}
                                        </div>
                                    </td>
                                    <td style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '1.1rem' }}>{s.goles}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

const SeasonDashboard = () => {
    const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const searchParams = new URLSearchParams(location.search);
    const initialTab = searchParams.get('tab') || 'standings';
    const [activeTab, setActiveTab] = useState(initialTab);

    // Sync state if URL changes (e.g. back button)
    useEffect(() => {
        const tab = searchParams.get('tab') || 'standings';
        setActiveTab(tab);
    }, [location.search]);

    const handleTabChange = (tabId) => {
        setActiveTab(tabId);
        navigate(`/season/${id}?tab=${tabId}`, { replace: true });
    };

    return (
        <div className="container animate-fade-in">
            <div className="dashboard-header" style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <h1 className="title-gradient" style={{ fontSize: '2.5rem', margin: 0 }}>Panel de Temporada</h1>
                <Link to="/seasons" className="btn" style={{ background: 'rgba(255,255,255,0.1)' }}>Cambiar Temporada</Link>
            </div>

            {/* Navigation Tabs */}
            <div style={{
                display: 'flex',
                gap: '1rem',
                marginBottom: '2rem',
                borderBottom: '1px solid var(--border)',
                overflowX: 'auto'
            }}>
                {[
                    { id: 'standings', label: 'Clasificación', icon: <Activity size={18} /> },
                    { id: 'bracket', label: 'Eliminatorias', icon: <Trophy size={18} /> },
                    { id: 'matches', label: 'Calendario', icon: <Calendar size={18} /> },
                    { id: 'teams', label: 'Equipos', icon: <Users size={18} /> },
                    { id: 'scorers', label: 'Goleadores', icon: <Trophy size={18} /> }
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => handleTabChange(tab.id)}
                        style={{
                            background: 'none',
                            border: 'none',
                            borderBottom: activeTab === tab.id ? '2px solid var(--primary)' : '2px solid transparent',
                            color: activeTab === tab.id ? 'white' : 'var(--text-muted)',
                            padding: '1rem',
                            cursor: 'pointer',
                            display: 'flex',
                            gap: '0.5rem',
                            alignItems: 'center',
                            fontWeight: activeTab === tab.id ? 'bold' : 'normal',
                            fontSize: '1rem'
                        }}
                    >
                        {tab.icon} {tab.label}
                    </button>
                ))}
            </div>

            {/* Content Area */}
            <div className="dashboard-content">
                <div className={`tab-container ${activeTab === 'standings' ? 'grid-layout' : ''}`}>
                    <div className="main-content-area">
                        {activeTab === 'standings' && <Standings seasonId={id} />}
                        {activeTab === 'bracket' && <Bracket seasonId={id} />}
                        {activeTab === 'matches' && <Matches seasonId={id} />}
                        {activeTab === 'teams' && <Teams seasonId={id} />}
                        {activeTab === 'scorers' && <Scorers seasonId={id} />}
                    </div>

                    {activeTab === 'standings' && (
                        <div className="sidebar-area hide-on-mobile">
                            <SponsorAds location="sidebar" title="Sponsors Oficiales" />
                        </div>
                    )}
                </div>

                <style>{`
                    .dashboard-content {
                        position: relative;
                        width: 100%;
                    }
                    .tab-container {
                        display: block;
                        width: 100%;
                    }
                    .grid-layout {
                        display: grid;
                        grid-template-columns: 1fr 300px;
                        gap: 2rem;
                        align-items: start;
                    }
                    .main-content-area {
                        min-width: 0;
                        width: 100%;
                    }
                    .sidebar-area {
                        position: sticky;
                        top: 100px;
                    }
                    @media (max-width: 1024px) {
                        .grid-layout {
                            grid-template-columns: 1fr;
                            display: block;
                        }
                        .sidebar-area {
                            display: none;
                        }
                    }
                `}</style>
            </div>
        </div>
    );
};

export default SeasonDashboard;
