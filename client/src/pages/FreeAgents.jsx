import React, { useState, useEffect } from 'react';
import { UserPlus, MessageCircle, Shield, Search, Star, Info } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const FreeAgents = () => {
    const [agents, setAgents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        nombre: '',
        posicion: '',
        nivel: 'medio',
        descripcion: '',
        contacto: ''
    });
    const [status, setStatus] = useState({ type: '', msg: '' });

    const fetchAgents = () => {
        setLoading(true);
        fetch('api/free_agents.php')
            .then(res => res.json())
            .then(data => {
                setAgents(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    };

    useEffect(() => {
        fetchAgents();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus({ type: 'loading', msg: 'Publicando anuncio...' });

        fetch('api/free_agents.php', {
            method: 'POST',
            body: JSON.stringify(formData)
        })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    setStatus({ type: 'success', msg: '¡Anuncio publicado con éxito! Mucha suerte.' });
                    setFormData({ nombre: '', posicion: '', nivel: 'medio', descripcion: '', contacto: '' });
                    setShowForm(false);
                    fetchAgents();
                } else {
                    setStatus({ type: 'error', msg: data.error || 'Error al publicar' });
                }
            })
            .catch(() => setStatus({ type: 'error', msg: 'Error de conexión' }));
    };

    return (
        <div className="container animate-fade-in" style={{ paddingBottom: '4rem' }}>
            <Helmet>
                <title>Buscando Equipo | Mercado de Fichajes BCL</title>
                <meta name="description" content="¿Eres un jugador libre? Anúnciate para que los equipos de la Liga BCL puedan contactarte. La bolsa de jugadores más activa de Badajoz." />
            </Helmet>

            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 className="title-gradient" style={{ fontSize: '3rem', marginBottom: '1rem' }}>Mercado de Fichajes</h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
                    ¿Eres un lobo solitario buscando manada? Anúnciate aquí y deja que los equipos de la liga te encuentren.
                </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '3rem' }}>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="btn btn-primary"
                    style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}
                >
                    <UserPlus size={20} /> {showForm ? 'Cerrar Formulario' : 'Anunciarme como Jugador Libre'}
                </button>
            </div>

            {showForm && (
                <div className="card animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto 3rem', border: '1px solid var(--primary)' }}>
                    <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Star color="var(--primary)" /> Mis datos de jugador
                    </h3>
                    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.25rem' }}>
                        <div style={{ display: 'grid', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Nombre Completo / Apodo</label>
                            <input
                                type="text"
                                className="glass"
                                required
                                value={formData.nombre}
                                onChange={e => setFormData({ ...formData, nombre: e.target.value })}
                                style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--border)', color: 'white' }}
                            />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div style={{ display: 'grid', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Posición Principal</label>
                                <input
                                    type="text"
                                    placeholder="Ej: Portero, Central..."
                                    className="glass"
                                    required
                                    value={formData.posicion}
                                    onChange={e => setFormData({ ...formData, posicion: e.target.value })}
                                    style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--border)', color: 'white' }}
                                />
                            </div>
                            <div style={{ display: 'grid', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Mi Nivel</label>
                                <select
                                    className="glass"
                                    value={formData.nivel}
                                    onChange={e => setFormData({ ...formData, nivel: e.target.value })}
                                    style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--border)', color: 'white' }}
                                >
                                    <option value="principiante">Principiante</option>
                                    <option value="medio">Nivel Medio</option>
                                    <option value="avanzado">Avanzado</option>
                                    <option value="pro">Pro / Federado</option>
                                </select>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Contacto (Instagram, WhatsApp, etc.)</label>
                            <input
                                type="text"
                                placeholder="@usuario o nº de teléfono"
                                className="glass"
                                required
                                value={formData.contacto}
                                onChange={e => setFormData({ ...formData, contacto: e.target.value })}
                                style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--border)', color: 'white' }}
                            />
                        </div>

                        <div style={{ display: 'grid', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Sobre mí (Experiencia, disponibilidad...)</label>
                            <textarea
                                className="glass"
                                rows="3"
                                value={formData.descripcion}
                                onChange={e => setFormData({ ...formData, descripcion: e.target.value })}
                                style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--border)', color: 'white', resize: 'none' }}
                            ></textarea>
                        </div>

                        {status.msg && (
                            <div style={{
                                padding: '1rem',
                                borderRadius: '8px',
                                background: status.type === 'error' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                                color: status.type === 'error' ? '#ef4444' : '#10b981',
                                border: `1px solid ${status.type === 'error' ? '#ef444466' : '#10b98166'}`,
                                fontSize: '0.9rem'
                            }}>
                                {status.msg}
                            </div>
                        )}

                        <button type="submit" className="btn btn-primary" style={{ padding: '1rem' }}>Publicar Anuncio</button>
                    </form>
                </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {loading ? (
                    <p style={{ textAlign: 'center', gridColumn: '1/-1' }}>Cargando jugadores disponibles...</p>
                ) : agents.length === 0 ? (
                    <div className="card" style={{ gridColumn: '1/-1', textAlign: 'center', padding: '3rem', opacity: 0.6 }}>
                        <Search size={48} style={{ marginBottom: '1rem' }} />
                        <p>No hay jugadores anunciados en este momento. ¡Sé el primero!</p>
                    </div>
                ) : (
                    agents.map((agent, idx) => (
                        <div key={idx} className="card animate-fade-in" style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1rem',
                            border: '1px solid rgba(255,255,255,0.05)',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                position: 'absolute',
                                top: '0.5rem',
                                right: '0.5rem',
                                fontSize: '0.65rem',
                                background: 'rgba(255,255,255,0.05)',
                                padding: '2px 8px',
                                borderRadius: '10px',
                                color: 'var(--text-muted)'
                            }}>
                                {new Date(agent.fecha_publicacion).toLocaleDateString()}
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{
                                    width: '50px',
                                    height: '50px',
                                    borderRadius: '50%',
                                    background: 'var(--primary)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'black'
                                }}>
                                    <Shield size={24} />
                                </div>
                                <div>
                                    <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{agent.nombre}</h3>
                                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', fontSize: '0.8rem', color: 'var(--primary)' }}>
                                        <Star size={12} fill="currentColor" /> {agent.nivel.toUpperCase()}
                                    </div>
                                </div>
                            </div>

                            <div style={{ fontSize: '0.9rem', background: 'rgba(255,255,255,0.03)', padding: '0.75rem', borderRadius: '8px', borderLeft: '3px solid var(--primary)' }}>
                                <strong>Posición:</strong> {agent.posicion}
                            </div>

                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', minHeight: '3rem' }}>
                                {agent.descripcion || "Jugador buscando nuevos retos en la Liga BCL."}
                            </p>

                            <div style={{
                                marginTop: 'auto',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                padding: '0.75rem',
                                background: 'rgba(16, 185, 129, 0.1)',
                                borderRadius: '8px',
                                color: '#10b981',
                                fontSize: '0.9rem',
                                fontWeight: 'bold',
                                wordBreak: 'break-all'
                            }}>
                                <MessageCircle size={18} /> {agent.contacto}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default FreeAgents;
