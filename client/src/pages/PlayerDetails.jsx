import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { User, Shield, Trophy, Target, Award, ArrowLeft, History } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const PlayerDetails = () => {
    const { id } = useParams();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`api/player_details.php?id=${id}`)
            .then(res => res.json())
            .then(d => {
                setData(d);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Cargando perfil...</div>;
    if (!data || !data.info) return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Jugador no encontrado.</div>;

    const { info, history } = data;

    return (
        <div className="container animate-fade-in" style={{ paddingBottom: '4rem' }}>
            <Helmet>
                <title>{info.nombre} {info.apellido} | Perfil de Jugador</title>
                <meta name="description" content={`Estadísticas totales y trayectoria de ${info.nombre} en la Liga BCL.`} />
            </Helmet>

            <Link to="/teams" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', textDecoration: 'none', marginBottom: '2rem' }}>
                <ArrowLeft size={18} /> Volver a equipos
            </Link>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
                {/* Perfil Lateral */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
                        <div style={{
                            width: '180px',
                            height: '180px',
                            borderRadius: '50%',
                            margin: '0 auto 1.5rem',
                            overflow: 'hidden',
                            border: '4px solid var(--primary)',
                            background: 'var(--bg-dark)'
                        }}>
                            <img
                                src={info.foto_url || 'https://www.pngarts.com/files/10/Default-Profile-Picture-PNG-Transparent-Image.png'}
                                alt={info.nombre}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </div>
                        <h1 style={{ fontSize: '1.8rem', margin: '0 0 0.5rem 0' }}>{info.nombre} {info.apellido}</h1>
                        <div style={{
                            display: 'inline-block',
                            padding: '0.4rem 1rem',
                            background: 'rgba(52, 211, 153, 0.1)',
                            color: 'var(--primary)',
                            borderRadius: '20px',
                            fontWeight: 'bold',
                            fontSize: '0.9rem',
                            textTransform: 'uppercase'
                        }}>
                            {info.posicion || 'Jugador'}
                        </div>
                    </div>

                    <div className="card" style={{ padding: '1.5rem' }}>
                        <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Shield size={20} color="var(--primary)" /> Trayectoria
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {history.map((h, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                                    <img src={h.escudo_url} style={{ width: '30px', height: '30px', objectFit: 'contain' }} alt="" />
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{h.equipo_nombre}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{h.temporada_nombre}</div>
                                    </div>
                                </div>
                            ))}
                            {history.length === 0 && <p className="text-muted" style={{ fontSize: '0.9rem' }}>No hay historial registrado.</p>}
                        </div>
                    </div>
                </div>

                {/* Estadísticas Principales */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
                        <StatCard icon={<Trophy color="#fbbf24" />} label="Partidos" value={info.total_partidos} />
                        <StatCard icon={<Target color="var(--primary)" />} label="Goles" value={info.total_goles} />
                        <StatCard icon={<Award color="#facc15" />} label="Amarillas" value={info.total_amarillas} />
                        <StatCard icon={<Award color="#f87171" />} label="Rojas" value={info.total_rojas} />
                    </div>

                    <div className="card" style={{ padding: '2.5rem', flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                            <History size={24} color="var(--primary)" />
                            <h2 style={{ margin: 0 }}>Rendimiento Histórico</h2>
                        </div>

                        <div style={{ background: 'rgba(255,255,255,0.02)', padding: '2rem', borderRadius: '16px', textAlign: 'center' }}>
                            <div style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                                Promedio de Goles por Partido
                            </div>
                            <div style={{ fontSize: '4rem', fontWeight: 'bold', color: 'white' }}>
                                {info.total_partidos > 0 ? (info.total_goles / info.total_partidos).toFixed(2) : '0.00'}
                            </div>
                            <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '3rem' }}>
                                <div>
                                    <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase' }}>Goles Totales</div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{info.total_goles}</div>
                                </div>
                                <div style={{ width: '1px', background: 'var(--border)' }}></div>
                                <div>
                                    <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase' }}>Eficiencia</div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{info.total_partidos > 0 ? Math.round((info.total_goles / info.total_partidos) * 100) : 0}%</div>
                                </div>
                            </div>
                        </div>

                        <div style={{ marginTop: '2.5rem' }}>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', fontStyle: 'italic' }}>
                                * Las estadísticas se calculan automáticamente a partir de las actas de partidos finalizados en todas las temporadas registradas.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ icon, label, value }) => (
    <div className="card" style={{ textAlign: 'center', padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.75rem', borderRadius: '12px', marginBottom: '0.5rem' }}>
            {icon}
        </div>
        <div style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>{value}</div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>{label}</div>
    </div>
);

export default PlayerDetails;
