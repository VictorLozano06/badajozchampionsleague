import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Trophy, Users, Activity } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const Home = () => {
    const [activeSeason, setActiveSeason] = useState("Temporada Actual");

    useEffect(() => {
        fetch('api/seasons.php')
            .then(res => res.json())
            .then(data => {
                if (data && data.length > 0) {
                    const active = data.find(s => s.estado === 'activa') || data[0];
                    setActiveSeason(active.nombre);
                }
            })
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="animate-fade-in">
            <Helmet>
                <title>Liga BCL | Fútbol 7 Amateur en Badajoz</title>
                <meta name="description" content="La mejor liga de fútbol 7 en Badajoz. Competición amateur, estadísticas en vivo, clasificaciones y gestión profesional. Únete a la Liga BCL." />
                <meta name="keywords" content="futbol 7 badajoz, liga badajoz, liga amateur, torneo futbol, bcl, liga bcl, futbol extremadura" />
                <script type="application/ld+json">
                    {`
                        {
                          "@context": "https://schema.org",
                          "@type": "SportsLeague",
                          "name": "Liga Profesional BCL",
                          "sport": "Soccer",
                          "location": {
                            "@type": "Place",
                            "address": {
                              "@type": "PostalAddress",
                              "addressLocality": "Badajoz",
                              "addressRegion": "Extremadura",
                              "addressCountry": "ES"
                            }
                          },
                          "description": "La competición de fútbol 7 referente en Badajoz con seguimiento profesional."
                        }
                    `}
                </script>
            </Helmet>

            {/* Hero Section */}
            <section style={{
                position: 'relative',
                padding: '6rem 0',
                textAlign: 'center',
                background: 'radial-gradient(circle at center, rgba(212, 175, 55, 0.15) 0%, rgba(9, 9, 11, 0) 70%)',
                marginBottom: '4rem'
            }}>
                <div className="container">
                    <span style={{
                        color: 'var(--primary)',
                        fontWeight: 'bold',
                        letterSpacing: '2px',
                        textTransform: 'uppercase',
                        fontSize: '0.9rem',
                        marginBottom: '1rem',
                        display: 'block'
                    }}>
                        {activeSeason}
                    </span>
                    <h1 className="title-gradient" style={{
                        fontSize: '4rem',
                        lineHeight: '1.1',
                        marginBottom: '1.5rem',
                        fontWeight: '800'
                    }}>
                        LIGA PROFESIONAL BCL
                    </h1>
                    <p style={{
                        fontSize: '1.25rem',
                        color: 'var(--text-muted)',
                        maxWidth: '700px',
                        margin: '0 auto 2.5rem'
                    }}>
                        Sigue de cerca a tus equipos favoritos, consulta las estadísticas en tiempo real y vive la pasión del mejor fútbol.
                    </p>

                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <Link to="/seasons" className="btn btn-primary">
                            Ver Temporadas <ArrowRight size={18} />
                        </Link>
                        <Link to="/join" className="btn" style={{ background: 'rgba(255,255,255,0.1)', color: 'white' }}>
                            Inscríbete
                        </Link>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <div className="container" style={{ marginBottom: '4rem' }}>
                <div className="card" style={{
                    background: 'linear-gradient(to right, rgba(212, 175, 55, 0.05), rgba(9, 9, 11, 0.5))',
                    borderLeft: '4px solid var(--primary)',
                    textAlign: 'left'
                }}>
                    <h2 className="title-gradient" style={{ fontSize: '2rem', marginBottom: '1rem' }}>Liga de Fútbol 7 Rey en Badajoz</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.6' }}>
                        Bienvenidos a la competición amateur más emocionante de la región.
                        En la Liga BCL nos dedicamos a organizar torneos de alto nivel donde la deportividad,
                        la competitividad y el buen ambiente son los protagonistas.
                        Contamos con árbitros federados, campos de césped artificial de última generación
                        y un seguimiento estadístico profesional para que te sientas como una verdadera estrella.
                        ¡Forma tu equipo y demuestra quién es el rey del campo!
                    </p>
                </div>
            </div>

            {/* Features Grid */}
            <div className="container">
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem',
                    marginBottom: '4rem'
                }}>
                    <FeatureCard
                        icon={<Trophy size={32} color="var(--primary)" />}
                        title="Competición de Élite"
                        desc="Los mejores equipos luchando por el título más prestigioso de la temporada."
                    />
                    <FeatureCard
                        icon={<Activity size={32} color="var(--accent)" />}
                        title="Estadísticas en Vivo"
                        desc="Analítica detallada de rendimiento, goles, asistencias y tarjetas jornada a jornada."
                    />
                    <FeatureCard
                        icon={<Users size={32} color="#C0C0C0" />}
                        title="Comunidad"
                        desc="Únete a miles de seguidores y compite en el mejor ambiente de fútbol 7."
                    />
                </div>
            </div>

        </div>
    );
};

const FeatureCard = ({ icon, title, desc }) => (
    <div className="card" style={{ textAlign: 'left' }}>
        <div style={{ marginBottom: '1rem', background: 'rgba(255,255,255,0.05)', width: 'fit-content', padding: '1rem', borderRadius: '12px' }}>
            {icon}
        </div>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{title}</h3>
        <p style={{ color: 'var(--text-muted)' }}>{desc}</p>
    </div>
);

export default Home;
