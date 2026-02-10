import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, ArrowLeft, Share2 } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const NewsDetails = () => {
    const { id } = useParams();
    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`api/news.php?action=detail&id=${id}`)
            .then(res => res.json())
            .then(data => {
                setItem(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [id]);

    const formatDate = (dateStr) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('es-ES', { day: '2-digit', month: 'long', year: 'numeric' });
    };

    if (loading) return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Cargando noticia...</div>;
    if (!item) return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Noticia no encontrada.</div>;

    return (
        <div className="container animate-fade-in" style={{ paddingBottom: '4rem', maxWidth: '900px' }}>
            <Helmet>
                <title>{item.titulo} | Liga BCL</title>
                <meta name="description" content={item.contenido.substring(0, 160)} />
            </Helmet>

            <Link to="/news" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', textDecoration: 'none', marginBottom: '2rem' }}>
                <ArrowLeft size={18} /> Volver al muro
            </Link>

            <div style={{ position: 'relative', borderRadius: '24px', overflow: 'hidden', height: '400px', marginBottom: '3rem', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}>
                <img
                    src={item.imagen_url || 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=1200'}
                    alt={item.titulo}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '3rem', background: 'linear-gradient(transparent, rgba(0,0,0,0.9))' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--primary)', marginBottom: '1rem', fontWeight: 'bold' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                            <Calendar size={16} />
                            {formatDate(item.created_at)}
                        </span>
                    </div>
                    <h1 style={{ fontSize: '3rem', margin: 0, lineHeight: '1.1' }}>{item.titulo}</h1>
                </div>
            </div>

            <div className="card" style={{ padding: '3rem', fontSize: '1.15rem', lineHeight: '1.8', color: '#e2e8f0' }}>
                <div dangerouslySetInnerHTML={{ __html: item.contenido.replace(/\n/g, '<br/>') }} />

                <div style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                        Redacción Liga BCL
                    </div>
                    <button className="btn" style={{ background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={() => {
                        if (navigator.share) {
                            navigator.share({ title: item.titulo, url: window.location.href });
                        } else {
                            navigator.clipboard.writeText(window.location.href);
                            alert('Enlace copiado al portapapeles');
                        }
                    }}>
                        <Share2 size={18} /> Compartir
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NewsDetails;
