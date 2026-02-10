import React, { useEffect, useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { Calendar, Users, Activity, ArrowLeft } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const TeamDetails = () => {
    const { id } = useParams();
    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const seasonId = searchParams.get('season_id') || 0;

    // Back Path logic
    const backPath = seasonId && seasonId != '0' ? `/season/${seasonId}?tab=teams` : '/teams';
    const backLabel = seasonId && seasonId != '0' ? 'Volver a la Temporada' : 'Volver a Equipos';

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`api/team_details.php?id=${id}&season_id=${seasonId}`)
            .then(res => res.json())
            .then(resData => {
                setData(resData);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [id, seasonId]);

    if (loading) return <div className="container" style={{ padding: '2rem' }}>Cargando equipo...</div>;
    if (data && data.error) return (
        <div className="container" style={{ padding: '2rem', textAlign: 'center' }}>
            <h2>Error</h2>
            <p className="text-muted">{data.error}</p>
            <Link to="/teams" className="btn btn-primary" style={{ marginTop: '1rem' }}>Volver a Equipos</Link>
        </div>
    );
    if (!data) return <div className="container" style={{ padding: '2rem' }}>Cargando...</div>;

    const { info, players, matches } = data;

    return (
        <div className="container animate-fade-in" style={{ paddingBottom: '4rem' }}>
            <Link to={backPath} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--text-muted)' }}>
                <ArrowLeft size={18} /> {backLabel}
            </Link>

            <Helmet>
                <title>{info.nombre} | Equipo de Fútbol 7 en Badajoz</title>
                <meta name="description" content={`Estadísticas, plantilla y últimos resultados de ${info.nombre} en la Liga BCL de Badajoz. Toda la información del equipo actualizada.`} />
                <link rel="canonical" href={`https://www.badajozchampionsleague.com/#/team/${id}`} />
                {info.escudo_url && <meta property="og:image" content={info.escudo_url} />}
            </Helmet>

            {/* Header */}
            <div className="glass" style={{
                padding: '3rem',
                borderRadius: '16px',
                textAlign: 'center',
                background: `linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.9)), url(${info.escudo_url}) no-repeat center/cover`,
                position: 'relative',
                overflow: 'hidden',
                borderTop: `4px solid ${info.color_principal}`
            }}>
                <div style={{ position: 'relative', zIndex: 2 }}>
                    <img src={info.escudo_url} alt={info.nombre} style={{ width: '120px', height: '120px', objectFit: 'contain', marginBottom: '1rem' }} />
                    <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '0.5rem' }}>{info.nombre}</h1>
                    {info.instagram_url && <a href={info.instagram_url} target="_blank" style={{ color: 'var(--primary)' }}>Instagram Oficial</a>}
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '2rem' }}>

                {/* Plantilla */}
                <div className="card">
                    <h2 style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <Users color="var(--primary)" /> Plantilla Temporada
                    </h2>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
                        gap: '1.5rem',
                        maxHeight: '600px',
                        overflowY: 'auto'
                    }}>
                        {players.length === 0 ? (
                            <p className="text-muted" style={{ padding: '1rem', fontStyle: 'italic' }}>
                                No hay jugadores registrados para esta temporada.
                            </p>
                        ) : (
                            players.map(p => (
                                <Link
                                    to={`/player/${p.id_jugador}`}
                                    key={p.id_jugador}
                                    style={{
                                        background: 'rgba(255,255,255,0.05)',
                                        borderRadius: '12px',
                                        padding: '1rem',
                                        textAlign: 'center',
                                        border: '1px solid transparent',
                                        transition: 'all 0.3s',
                                        textDecoration: 'none',
                                        color: 'inherit',
                                        display: 'block',
                                        marginBottom: '0.5rem'
                                    }}
                                    className="player-card-hover"
                                >
                                    <div style={{
                                        width: '80px', height: '80px', borderRadius: '50%',
                                        background: '#333', margin: '0 auto 1rem', overflow: 'hidden'
                                    }}>
                                        {p.foto_url
                                            ? <img src={p.foto_url} alt={p.nombre} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                            : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', background: 'var(--bg-surface)' }}>{p.nombre.charAt(0)}</div>
                                        }
                                    </div>
                                    <h4 style={{ marginBottom: '0.25rem' }}>{p.nombre} {p.apellido}</h4>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 'bold', marginBottom: '1rem' }}>
                                        {p.posicion.toUpperCase()}
                                    </div>

                                    <div style={{ display: 'flex', justifyContent: 'space-around', fontSize: '0.8rem', background: 'rgba(0,0,0,0.2)', padding: '0.5rem', borderRadius: '8px' }}>
                                        <div title="Goles">
                                            <div style={{ fontWeight: 'bold' }}>{p.goles || 0}</div>
                                            <div style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>G</div>
                                        </div>
                                        <div title="Tarjetas Amarillas">
                                            <div style={{ fontWeight: 'bold' }}>{p.tarjetas_amarillas || 0}</div>
                                            <div style={{ color: '#fbbf24', fontSize: '0.7rem' }}>🟨</div>
                                        </div>
                                        <div title="Tarjetas Rojas">
                                            <div style={{ fontWeight: 'bold' }}>{p.tarjetas_rojas || 0}</div>
                                            <div style={{ color: '#ef4444', fontSize: '0.7rem' }}>🟥</div>
                                        </div>
                                    </div>
                                </Link>
                            ))
                        )}
                    </div>
                </div>

                {/* Últimos resultados */}
                <div className="card">
                    <h2 style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <Activity color="var(--accent)" /> Últimos 5 Partidos
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {matches.length === 0 ? (
                            <p className="text-muted" style={{ padding: '1rem', fontStyle: 'italic' }}>
                                Aún no hay partidos finalizados registrados en esta temporada.
                            </p>
                        ) : (
                            matches.map(m => (
                                <div key={m.id_partido} style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    padding: '1rem',
                                    background: 'rgba(255,255,255,0.03)',
                                    borderRadius: '8px'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '40%', justifyContent: 'flex-end' }}>
                                        <span style={{ fontSize: '0.9rem' }}>{m.local}</span>
                                        <img src={m.local_escudo} width="24" height="24" alt="" />
                                    </div>
                                    <div style={{ fontWeight: 'bold', padding: '0 1rem' }}>
                                        {m.goles_local} - {m.goles_visitante}
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '40%' }}>
                                        <img src={m.visit_escudo} width="24" height="24" alt="" />
                                        <span style={{ fontSize: '0.9rem' }}>{m.visit}</span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default TeamDetails;
