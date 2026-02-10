import React, { useEffect, useState } from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import SeasonSelector from '../components/SeasonSelector';

const Matches = ({ seasonId }) => {
    const [groupedMatches, setGroupedMatches] = useState({});
    const [seasons, setSeasons] = useState([]);
    const [selectedSeasonId, setSelectedSeasonId] = useState(seasonId || null);
    const [loading, setLoading] = useState(true);

    // 1. Fetch Seasons
    useEffect(() => {
        if (seasonId) {
            setSelectedSeasonId(seasonId);
            return;
        }

        fetch('api/seasons.php')
            .then(res => res.json())
            .then(data => {
                if (data && data.length > 0) {
                    setSeasons(data);
                    const active = data.find(s => s.estado === 'activa') || data[0];
                    setSelectedSeasonId(active.id_temporada);
                } else {
                    setLoading(false);
                }
            })
            .catch(err => {
                console.error("Error fetching seasons:", err);
                setLoading(false);
            });
    }, [seasonId]);

    useEffect(() => {
        if (!selectedSeasonId) return;
        setLoading(true);
        fetch(`api/matches.php?id_temporada=${selectedSeasonId}`)
            .then(res => res.json())
            .then(data => {
                if (data.error) throw new Error(data.error);
                // Group by Jornada or Ronda
                const grouped = data.reduce((acc, match) => {
                    const groupKey = match.jornada_numero ? `Jornada ${match.jornada_numero}` : (match.ronda_nombre || 'Otros');
                    if (!acc[groupKey]) acc[groupKey] = [];
                    acc[groupKey].push(match);
                    return acc;
                }, {});
                setGroupedMatches(grouped);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching matches:", err);
                setLoading(false);
            });
    }, [selectedSeasonId]);

    if (loading && !selectedSeasonId) return <div className="container" style={{ padding: '2rem' }}>Cargando partidos...</div>;

    return (
        <div className="container animate-fade-in">
            {!seasonId && <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '2rem',
                flexWrap: 'wrap',
                gap: '1rem'
            }}>
                <h1 className="title-gradient" style={{ fontSize: '2.5rem', margin: 0 }}>Calendario de Partidos</h1>
                <SeasonSelector
                    seasons={seasons}
                    selectedSeasonId={selectedSeasonId}
                    onSelect={setSelectedSeasonId}
                />
            </div>}

            {Object.keys(groupedMatches).length === 0 && <div className="card">No hay partidos registrados.</div>}

            {Object.keys(groupedMatches).map(groupName => (
                <div key={groupName} style={{ marginBottom: '3rem' }}>
                    <h2 style={{
                        borderBottom: '1px solid var(--border)',
                        paddingBottom: '0.5rem',
                        marginBottom: '1.5rem',
                        color: 'var(--primary)'
                    }}>
                        {groupName}
                    </h2>
                    <div style={{ display: 'grid', gap: '1rem' }}>
                        {groupedMatches[groupName].map((match) => (
                            <Link to={`/match/${match.id_partido}`} key={match.id_partido} className="card match-card">
                                <div className="match-info">
                                    <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                        <Calendar size={14} /> {match.fecha} {match.hora?.substring(0, 5)}
                                    </span>
                                    <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                        {match.jornada_numero ? `Jornada ${match.jornada_numero}` : match.ronda_nombre}
                                    </span>
                                </div>

                                <div className="match-content">
                                    <div className="match-team local">
                                        <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>{match.local_nombre}</span>
                                        {match.local_escudo && <img src={match.local_escudo} alt="" style={{ width: '40px', height: '40px', objectFit: 'contain' }} onError={(e) => e.target.style.display = 'none'} />}
                                    </div>

                                    <div className="match-score">
                                        {match.estado === 'finalizado' ? `${match.goles_local} - ${match.goles_visitante}` : 'VS'}
                                    </div>

                                    <div className="match-team visit">
                                        {match.visit_escudo && <img src={match.visit_escudo} alt="" style={{ width: '40px', height: '40px', objectFit: 'contain' }} onError={(e) => e.target.style.display = 'none'} />}
                                        <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>{match.visit_nombre}</span>
                                    </div>
                                </div>

                                <div className="match-status">
                                    <span style={{
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '20px',
                                        fontSize: '0.85rem',
                                        background: match.estado === 'finalizado' ? 'rgba(52, 211, 153, 0.2)' : 'rgba(59, 130, 246, 0.2)',
                                        color: match.estado === 'finalizado' ? '#34d399' : '#60a5fa'
                                    }}>
                                        {match.estado === 'finalizado' ? 'Finalizado' : 'Programado'}
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Matches;
