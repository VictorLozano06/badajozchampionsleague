import React, { useEffect, useState } from 'react';
import { Megaphone, Plus, Trash2, Edit, Save, X, ArrowLeft, ExternalLink, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminSponsors = () => {
    const [sponsors, setSponsors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        nombre: '',
        logo_url: '',
        enlace_url: '',
        activo: 1,
        ubicacion: 'sidebar'
    });

    useEffect(() => {
        fetchSponsors();
    }, []);

    const fetchSponsors = () => {
        setLoading(true);
        fetch('api/admin/patrocinadores.php')
            .then(res => res.json())
            .then(data => {
                setSponsors(Array.isArray(data) ? data : []);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    };

    const handleSave = (e) => {
        e.preventDefault();
        const action = editing ? 'update' : 'create';
        const payload = editing ? { ...formData, id_patrocinador: editing, action } : { ...formData, action };

        fetch('api/admin/patrocinadores.php', {
            method: 'POST',
            body: JSON.stringify(payload)
        })
            .then(res => res.json())
            .then(data => {
                alert(data.message || data.error);
                setEditing(null);
                setShowForm(false);
                setFormData({ nombre: '', logo_url: '', enlace_url: '', activo: 1, ubicacion: 'sidebar' });
                fetchSponsors();
            });
    };

    const handleDelete = (id) => {
        if (!window.confirm('¿Eliminar este patrocinador?')) return;
        fetch('api/admin/patrocinadores.php', {
            method: 'POST',
            body: JSON.stringify({ action: 'delete', id_patrocinador: id })
        })
            .then(res => res.json())
            .then(data => {
                alert(data.message);
                fetchSponsors();
            });
    };

    const startEdit = (item) => {
        setEditing(item.id_patrocinador);
        setFormData({
            nombre: item.nombre,
            logo_url: item.logo_url,
            enlace_url: item.enlace_url || '',
            activo: parseInt(item.activo),
            ubicacion: item.ubicacion
        });
        setShowForm(true);
    };

    return (
        <div className="container animate-fade-in" style={{ padding: '2rem 1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Link to="/admin/dashboard" style={{ color: 'var(--text-muted)' }}><ArrowLeft /></Link>
                    <h1 className="title-gradient">Patrocinadores y Ads</h1>
                </div>
                {!showForm && (
                    <button className="btn btn-primary" onClick={() => { setShowForm(true); setEditing(null); setFormData({ nombre: '', logo_url: '', enlace_url: '', activo: 1, ubicacion: 'sidebar' }); }}>
                        <Plus size={18} /> Añadir Sponsor
                    </button>
                )}
            </div>

            {showForm && (
                <div className="card" style={{ marginBottom: '2rem', border: '1px solid var(--primary)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                        <h3>{editing ? 'Editar Sponsor' : 'Nuevo Sponsor'}</h3>
                        <button onClick={() => setShowForm(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><X /></button>
                    </div>
                    <form onSubmit={handleSave} style={{ display: 'grid', gap: '1rem' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Nombre Comercial</label>
                                <input className="input-dark" value={formData.nombre} onChange={e => setFormData({ ...formData, nombre: e.target.value })} required />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Ubicación</label>
                                <select className="input-dark" value={formData.ubicacion} onChange={e => setFormData({ ...formData, ubicacion: e.target.value })}>
                                    <option value="header">Cabecera Partidos (Header)</option>
                                    <option value="sidebar">Lateral Clasificación (Sidebar)</option>
                                    <option value="footer">Pie de Página (Footer)</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>URL Logo (PNG preferiblemente)</label>
                            <input className="input-dark" value={formData.logo_url} onChange={e => setFormData({ ...formData, logo_url: e.target.value })} required placeholder="https://..." />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>URL Enlace Web</label>
                            <input className="input-dark" value={formData.enlace_url} onChange={e => setFormData({ ...formData, enlace_url: e.target.value })} placeholder="https://..." />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                                <input type="checkbox" checked={formData.activo === 1} onChange={e => setFormData({ ...formData, activo: e.target.checked ? 1 : 0 })} />
                                <span>Sponsor Activo (se muestra en la web)</span>
                            </label>
                        </div>
                        <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
                            <button className="btn btn-primary" type="submit" style={{ flex: 1, justifyContent: 'center' }}>
                                <Save size={18} /> {editing ? 'Actualizar Sponsor' : 'Guardar Sponsor'}
                            </button>
                            <button className="btn" type="button" onClick={() => setShowForm(false)} style={{ background: 'rgba(255,255,255,0.05)' }}>
                                Cancelar
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="grid-sponsors" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {loading ? (
                    <p style={{ gridColumn: '1/-1', textAlign: 'center', padding: '3rem' }}>Cargando patrocinadores...</p>
                ) : sponsors.length === 0 ? (
                    <div className="card" style={{ gridColumn: '1/-1', textAlign: 'center', padding: '4rem' }}>
                        <Megaphone size={48} style={{ margin: '0 auto 1.5rem', opacity: 0.2 }} />
                        <p>No hay patrocinadores registrados aún.</p>
                    </div>
                ) : sponsors.map(item => (
                    <div key={item.id_patrocinador} className="card" style={{ position: 'relative', overflow: 'hidden', borderTop: item.activo === 1 ? '4px solid var(--primary)' : '4px solid #666' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                            <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)' }}>
                                {item.ubicacion.toUpperCase()}
                            </span>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button onClick={() => startEdit(item)} disabled={loading} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><Edit size={16} /></button>
                                <button onClick={() => handleDelete(item.id_patrocinador)} disabled={loading} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}><Trash2 size={16} /></button>
                            </div>
                        </div>

                        <div style={{ width: '100%', height: '120px', background: 'white', borderRadius: '8px', padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                            <img src={item.logo_url} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} alt={item.nombre} />
                        </div>

                        <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.2rem' }}>{item.nombre}</h3>

                        {item.enlace_url && (
                            <a href={item.enlace_url} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontSize: '0.85rem' }}>
                                <Globe size={14} /> Web del Patrocinador <ExternalLink size={12} />
                            </a>
                        )}

                        {!item.activo && (
                            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
                                <span style={{ padding: '0.5rem 1rem', background: '#333', borderRadius: '4px', border: '1px solid #666', fontWeight: 'bold', transform: 'rotate(-5deg)' }}>INACTIVO</span>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <style>{`
                .input-dark {
                    padding: 0.75rem;
                    borderRadius: 8px;
                    border: 1px solid var(--border);
                    background: rgba(0,0,0,0.3);
                    color: white;
                    outline: none;
                    width: 100%;
                    font-family: inherit;
                }
                .input-dark:focus {
                    border-color: var(--primary);
                }
            `}</style>
        </div>
    );
};

export default AdminSponsors;
