import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Briefcase, Trash2, Calendar, Phone, Mail, User } from 'lucide-react';

const AdminSettings = () => {
    const [requests, setRequests] = useState({ teams: [], sponsors: [] });
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('teams');

    const fetchRequests = () => {
        setLoading(true);
        fetch('api/admin/requests_mgmt.php?action=list')
            .then(res => res.json())
            .then(data => {
                setRequests(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const handleDelete = (id, type) => {
        if (!window.confirm('¿Seguro que quieres eliminar este registro?')) return;

        const action = type === 'team' ? 'delete_team' : 'delete_sponsor';
        fetch(`api/admin/requests_mgmt.php?action=${action}&id=${id}`)
            .then(() => fetchRequests());
    };

    const formatDate = (dateStr) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className="container animate-fade-in" style={{ padding: '2rem' }}>
            <Link to="/admin/dashboard" style={{ marginBottom: '2rem', display: 'block', color: 'var(--text-muted)' }}>&larr; Volver al Panel</Link>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 className="title-gradient">Gestión de Solicitudes</h1>
                <button onClick={fetchRequests} className="btn" style={{ background: 'rgba(255,255,255,0.05)' }}>Actualizar</button>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--border)' }}>
                <button
                    onClick={() => setActiveTab('teams')}
                    style={{
                        padding: '1rem 2rem', background: 'none', border: 'none', cursor: 'pointer',
                        color: activeTab === 'teams' ? 'var(--primary)' : 'var(--text-muted)',
                        borderBottom: activeTab === 'teams' ? '2px solid var(--primary)' : '2px solid transparent',
                        fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem'
                    }}
                >
                    <Shield size={18} /> Equipos ({requests.teams.length})
                </button>
                <button
                    onClick={() => setActiveTab('sponsors')}
                    style={{
                        padding: '1rem 2rem', background: 'none', border: 'none', cursor: 'pointer',
                        color: activeTab === 'sponsors' ? 'var(--primary)' : 'var(--text-muted)',
                        borderBottom: activeTab === 'sponsors' ? '2px solid var(--primary)' : '2px solid transparent',
                        fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem'
                    }}
                >
                    <Briefcase size={18} /> Patrocinadores ({requests.sponsors.length})
                </button>
            </div>

            {loading ? (
                <p>Cargando solicitudes...</p>
            ) : (
                <div style={{ display: 'grid', gap: '1rem' }}>
                    {activeTab === 'teams' ? (
                        requests.teams.length > 0 ? (
                            requests.teams.map(req => (
                                <div key={req.id_inscripcion} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem' }}>
                                    <div>
                                        <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary)' }}>{req.nombre_equipo}</h3>
                                        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.9rem' }}>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><User size={14} /> {req.nombre_responsable}</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Phone size={14} /> {req.telefono}</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)' }}><Calendar size={14} /> {formatDate(req.fecha_registro)}</span>
                                        </div>
                                    </div>
                                    <button onClick={() => handleDelete(req.id_inscripcion, 'team')} className="btn" style={{ color: 'var(--accent)', background: 'rgba(244, 63, 94, 0.1)' }}>
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            ))
                        ) : <p className="text-muted">No hay inscripciones de equipos.</p>
                    ) : (
                        requests.sponsors.length > 0 ? (
                            requests.sponsors.map(req => (
                                <div key={req.id_solicitud} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem' }}>
                                    <div>
                                        <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--primary)' }}>{req.nombre_empresa}</h3>
                                        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.9rem' }}>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Phone size={14} /> {req.telefono}</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Mail size={14} /> {req.correo}</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)' }}><Calendar size={14} /> {formatDate(req.fecha_registro)}</span>
                                        </div>
                                    </div>
                                    <button onClick={() => handleDelete(req.id_solicitud, 'sponsor')} className="btn" style={{ color: 'var(--accent)', background: 'rgba(244, 63, 94, 0.1)' }}>
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            ))
                        ) : <p className="text-muted">No hay solicitudes de patrocinio.</p>
                    )}
                </div>
            )}
        </div>
    );
};

export default AdminSettings;
