import React, { useEffect, useState } from 'react';
import { Trophy, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

const Bracket = ({ seasonId }) => {
    const [phases, setPhases] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!seasonId) return;
        setLoading(true);
        fetch(`api/bracket.php?id_temporada=${seasonId}`)
            .then(res => res.json())
            .then(data => {
                setPhases(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [seasonId]);

    if (loading) return <div style={{ textAlign: 'center', padding: '3rem' }} className="animate-pulse">Cargando eliminatorias...</div>;

    if (phases.length === 0) return (
        <div className="card" style={{ textAlign: 'center', padding: '4rem', background: 'rgba(255,255,255,0.02)' }}>
            <Info size={40} style={{ marginBottom: '1rem', opacity: 0.2 }} />
            <p className="text-muted">No hay fases de eliminatoria configuradas para esta temporada aún.</p>
        </div>
    );

    return (
        <div className="bracket-container animate-fade-in">
            {phases.map(p => (
                <div key={p.id_fase} style={{ marginBottom: '4rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2.5rem' }}>
                        <div style={{ background: 'var(--accent)', padding: '0.8rem', borderRadius: '12px', display: 'flex' }}>
                            <Trophy size={24} color="#fff" />
                        </div>
                        <h2 style={{ fontSize: '2rem', margin: 0 }}>{p.nombre}</h2>
                    </div>

                    <div className="bracket-scroll-wrapper" style={{
                        display: 'flex',
                        gap: '2rem',
                        overflowX: 'auto',
                        paddingBottom: '2rem',
                        alignItems: 'flex-start'
                    }}>
                        {p.rondas.map((ronda, rIdx) => (
                            <div key={ronda.id_ronda} style={{
                                minWidth: '280px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '2rem',
                                justifyContent: 'space-around',
                                paddingTop: rIdx > 0 ? `${Math.pow(2, rIdx - 1) * 2}rem` : '0'
                            }}>
                                <div style={{
                                    textAlign: 'center',
                                    padding: '0.5rem',
                                    background: 'rgba(255,255,255,0.05)',
                                    borderRadius: '8px',
                                    marginBottom: '1rem',
                                    fontWeight: 'bold',
                                    color: 'var(--primary)',
                                    textTransform: 'uppercase',
                                    fontSize: '0.85rem',
                                    letterSpacing: '1px'
                                }}>
                                    {ronda.nombre}
                                </div>

                                {ronda.partidos.map((matchup, mIdx) => (
                                    <div key={matchup.id_emparejamiento} className="card match-node" style={{
                                        padding: '1rem',
                                        margin: 0,
                                        border: '1px solid rgba(255,255,255,0.05)',
                                        background: 'linear-gradient(135deg, var(--bg-card) 0%, rgba(255,255,255,0.02) 100%)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '0.5rem',
                                        minHeight: '120px',
                                        justifyContent: 'center',
                                        boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                                    }}>
                                        {/* Equipo Local (en la ida) */}
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: matchup.estado === 'finalizado' && matchup.goles_total_local < matchup.goles_total_visitante ? 0.4 : 1 }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                                <img src={matchup.local_escudo} style={{ width: '24px', height: '24px', objectFit: 'contain' }} alt="" />
                                                <span style={{ fontSize: '1rem', fontWeight: matchup.estado === 'finalizado' && matchup.goles_total_local > matchup.goles_total_visitante ? 'bold' : 'normal' }}>{matchup.local_nombre}</span>
                                            </div>
                                            <span style={{ fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--primary)' }}>{matchup.goles_total_local}</span>
                                        </div>

                                        {/* Separador / Detalle de piernas */}
                                        <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.7rem', color: 'var(--text-muted)', justifyContent: 'center' }}>
                                            {matchup.ida && (
                                                <Link to={`/match/${matchup.ida.id_partido}`} style={{ color: 'inherit', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.1)', padding: '2px 6px', borderRadius: '4px' }}>
                                                    Ida: {matchup.ida.estado === 'finalizado' ? `${matchup.ida.goles_local}-${matchup.ida.goles_visitante}` : '-'}
                                                </Link>
                                            )}
                                            {matchup.vuelta && (
                                                <Link to={`/match/${matchup.vuelta.id_partido}`} style={{ color: 'inherit', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.1)', padding: '2px 6px', borderRadius: '4px' }}>
                                                    Vta: {matchup.vuelta.estado === 'finalizado' ? `${matchup.vuelta.goles_local}-${matchup.vuelta.goles_visitante}` : '-'}
                                                </Link>
                                            )}
                                            {!matchup.vuelta && matchup.ida && !String(matchup.id_emparejamiento).startsWith('single_') && (
                                                <span>Esperando vuelta...</span>
                                            )}
                                        </div>

                                        {/* Equipo Visitante (en la ida) */}
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: matchup.estado === 'finalizado' && matchup.goles_total_visitante < matchup.goles_total_local ? 0.4 : 1 }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                                <img src={matchup.visit_escudo} style={{ width: '24px', height: '24px', objectFit: 'contain' }} alt="" />
                                                <span style={{ fontSize: '1rem', fontWeight: matchup.estado === 'finalizado' && matchup.goles_total_visitante > matchup.goles_total_local ? 'bold' : 'normal' }}>{matchup.visit_nombre}</span>
                                            </div>
                                            <span style={{ fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--primary)' }}>{matchup.goles_total_visitante}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            ))}

            <style dangerouslySetInnerHTML={{
                __html: `
                .match-node {
                    position: relative;
                }
                .match-node:hover {
                    transform: scale(1.02);
                    border-color: var(--primary) !important;
                    background: var(--bg-surface) !important;
                }
                /* Bracket lines logic (simplified for columns) */
                .bracket-scroll-wrapper > div:not(:last-child) .match-node::after {
                    content: "";
                    position: absolute;
                    right: -2rem;
                    top: 50%;
                    width: 2rem;
                    height: 1px;
                    background: rgba(255,255,255,0.1);
                    z-index: -1;
                }
                .bracket-scroll-wrapper::-webkit-scrollbar {
                    height: 6px;
                }
                .bracket-scroll-wrapper::-webkit-scrollbar-track {
                    background: rgba(255,255,255,0.02);
                }
                .bracket-scroll-wrapper::-webkit-scrollbar-thumb {
                    background: var(--border);
                    border-radius: 10px;
                }
            ` }} />
        </div>
    );
};

export default Bracket;
