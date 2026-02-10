import React, { useEffect, useState } from 'react';
import { Trophy } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import SeasonSelector from '../components/SeasonSelector';

const Standings = ({ seasonId }) => {
    const [standings, setStandings] = useState([]);
    const [seasons, setSeasons] = useState([]);
    const [selectedSeasonId, setSelectedSeasonId] = useState(seasonId || null);
    const [loading, setLoading] = useState(true);

    // 1. Fetch Seasons if NOT provided via props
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

    // 2. Fetch Standings
    useEffect(() => {
        if (!selectedSeasonId) return;

        setLoading(true);
        fetch(`api/standings.php?id_temporada=${selectedSeasonId}`)
            .then(res => res.json())
            .then(data => {
                setStandings(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching standings:", err);
                setLoading(false);
            });
    }, [selectedSeasonId]);

    if (loading && !selectedSeasonId) return <div className="container" style={{ padding: '2rem' }}>Cargando...</div>;

    return (
        <div className="container animate-fade-in">
            <Helmet>
                <title>Clasificación General | Liga BCL Badajoz</title>
                <meta name="description" content="Consulta la tabla de clasificación actualizada de la Liga BCL de Fútbol 7 en Badajoz. Puntos, goles, victorias y estadísticas de todos los equipos." />
            </Helmet>

            {!seasonId && <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '2rem',
                flexWrap: 'wrap',
                gap: '1rem'
            }}>
                <h1 className="title-gradient" style={{ fontSize: '2.5rem', margin: 0 }}>Tabla de Clasificación</h1>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--primary)' }}>
                        <Trophy />
                    </div>
                    <SeasonSelector
                        seasons={seasons}
                        selectedSeasonId={selectedSeasonId}
                        onSelect={setSelectedSeasonId}
                    />
                </div>
            </div>}

            <div className="card standings-card" style={{ padding: '0', overflow: 'hidden' }}>
                <div className="table-wrapper">
                    <table className="data-table agile-table">
                        <thead>
                            <tr>
                                <th style={{ width: '40px' }}>Pos</th>
                                <th>Equipo</th>
                                <th style={{ textAlign: 'center' }}>PJ</th>
                                <th style={{ textAlign: 'center' }}>V</th>
                                <th style={{ textAlign: 'center' }}>E</th>
                                <th style={{ textAlign: 'center' }}>D</th>
                                <th style={{ textAlign: 'center' }} className="hide-mobile">GF</th>
                                <th style={{ textAlign: 'center' }} className="hide-mobile">GC</th>
                                <th style={{ textAlign: 'center' }}>DG</th>
                                <th style={{ textAlign: 'center', color: 'var(--primary)', fontWeight: 'bold' }}>Pts</th>
                            </tr>
                        </thead>
                        <tbody>
                            {standings.map((team, index) => (
                                <tr key={index} className={index < 4 ? 'top-tier' : ''}>
                                    <td className="pos-cell">
                                        <span className="pos-number">{index + 1}</span>
                                    </td>
                                    <td className="team-cell">
                                        <div className="team-info">
                                            {team.escudo_url && (
                                                <img
                                                    src={team.escudo_url}
                                                    alt={team.nombre}
                                                    className="team-crest"
                                                    onError={(e) => { e.target.style.display = 'none' }}
                                                />
                                            )}
                                            <span className="team-name">{team.nombre}</span>
                                        </div>
                                    </td>
                                    <td style={{ textAlign: 'center' }}>{team.partidos_jugados}</td>
                                    <td style={{ textAlign: 'center' }}>{team.victorias}</td>
                                    <td style={{ textAlign: 'center' }}>{team.empates}</td>
                                    <td style={{ textAlign: 'center' }}>{team.derrotas}</td>
                                    <td style={{ textAlign: 'center' }} className="hide-mobile">{team.goles_favor}</td>
                                    <td style={{ textAlign: 'center' }} className="hide-mobile">{team.goles_contra}</td>
                                    <td style={{ textAlign: 'center' }}>
                                        <span style={{ color: team.diferencia_goles > 0 ? '#10b981' : team.diferencia_goles < 0 ? '#ef4444' : 'inherit' }}>
                                            {team.diferencia_goles > 0 ? `+${team.diferencia_goles}` : team.diferencia_goles}
                                        </span>
                                    </td>
                                    <td style={{ textAlign: 'center', fontWeight: 'bold !important', color: 'white' }} className="pts-cell">
                                        {team.puntos}
                                    </td>
                                </tr>
                            ))}
                            {standings.length === 0 && (
                                <tr><td colSpan="10" style={{ textAlign: 'center', padding: '2rem' }}>No hay datos disponibles</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <style>{`
                    .table-wrapper {
                        width: 100%;
                        overflow-x: auto;
                        -webkit-overflow-scrolling: touch;
                    }
                    .agile-table {
                        width: 100%;
                        border-collapse: collapse;
                        min-width: 450px;
                    }
                    .agile-table th {
                        font-size: 0.75rem;
                        padding: 1rem 0.5rem;
                        background: rgba(255,255,255,0.02);
                        text-transform: uppercase;
                        letter-spacing: 1px;
                        border-bottom: 2px solid var(--border);
                    }
                    .agile-table td {
                        padding: 0.85rem 0.5rem;
                        font-size: 0.9rem;
                        border-bottom: 1px solid rgba(255,255,255,0.05);
                    }
                    .team-info {
                        display: flex;
                        align-items: center;
                        gap: 0.75rem;
                    }
                    .team-crest {
                        width: 28px;
                        height: 28px;
                        object-fit: contain;
                    }
                    .team-name {
                        font-weight: 600;
                        white-space: nowrap;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        max-width: 150px;
                    }
                    .pos-number {
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        width: 24px;
                        height: 24px;
                        border-radius: 6px;
                        background: rgba(255,255,255,0.05);
                        font-size: 0.8rem;
                        font-weight: bold;
                    }
                    .top-tier .pos-number {
                        background: var(--primary);
                        color: black;
                    }
                    .pts-cell {
                        font-size: 1.1rem;
                        background: rgba(212, 175, 55, 0.1);
                    }
                    @media (max-width: 768px) {
                        .hide-mobile {
                            display: none !important;
                        }
                        .team-name {
                            max-width: 100px;
                            font-size: 0.85rem;
                        }
                        .agile-table td, .agile-table th {
                            padding: 0.75rem 0.4rem;
                        }
                        .pts-cell {
                            font-size: 1rem;
                        }
                    }
                `}</style>
            </div>
        </div>
    );
};

export default Standings;
