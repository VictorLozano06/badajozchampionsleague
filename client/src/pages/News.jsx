import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ChevronRight, Newspaper } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const News = () => {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('api/news.php?action=list&limit=20')
            .then(res => res.json())
            .then(data => {
                setNews(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const formatDate = (dateStr) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('es-ES', { day: '2-digit', month: 'long', year: 'numeric' });
    };

    if (loading) return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Cargando noticias...</div>;

    return (
        <div className="container animate-fade-in" style={{ paddingBottom: '4rem' }}>
            <Helmet>
                <title>Muro de Prensa | Liga BCL Badajoz</title>
                <meta name="description" content="Sigue toda la actualidad, crónicas y noticias de la Liga BCL de Fútbol 7 en Badajoz." />
            </Helmet>

            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 className="title-gradient" style={{ fontSize: '3rem', marginBottom: '1rem' }}>Muro de Prensa</h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Crónicas, anuncios y toda la actualidad de la liga</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
                {news.map(item => (
                    <Link to={`/news/${item.id_noticia}`} key={item.id_noticia} className="card news-card" style={{
                        textDecoration: 'none',
                        color: 'inherit',
                        padding: 0,
                        overflow: 'hidden',
                        display: 'flex',
                        flexDirection: 'column',
                        transition: 'transform 0.3s'
                    }}>
                        <div style={{ height: '200px', overflow: 'hidden', position: 'relative' }}>
                            <img
                                src={item.imagen_url || 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=800'}
                                alt={item.titulo}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(transparent, rgba(0,0,0,0.8))', padding: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.8)', fontSize: '0.8rem' }}>
                                    <Calendar size={14} />
                                    {formatDate(item.created_at)}
                                </div>
                            </div>
                        </div>
                        <div style={{ padding: '1.5rem' }}>
                            <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', lineHeight: '1.4' }}>{item.titulo}</h2>
                            <p style={{
                                color: 'var(--text-muted)',
                                fontSize: '0.9rem',
                                marginBottom: '1.5rem',
                                display: '-webkit-box',
                                WebkitLineClamp: 3,
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden'
                            }}>
                                {item.contenido.replace(/<[^>]*>?/gm, '').substring(0, 150)}...
                            </p>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.9rem' }}>
                                Leer más <ChevronRight size={16} />
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            {news.length === 0 && (
                <div style={{ textAlign: 'center', padding: '4rem', opacity: 0.5 }}>
                    <Newspaper size={48} style={{ marginBottom: '1rem' }} />
                    <p>No hay noticias publicadas todavía.</p>
                </div>
            )}

            <style>{`
                .news-card:hover {
                    transform: translateY(-8px);
                    border-color: var(--primary);
                }
            `}</style>
        </div>
    );
};

export default News;
