import React, { useEffect, useState } from 'react';
import { Plus, Edit, Trash, Upload } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminTeams = () => {
    const [teams, setTeams] = useState([]);
    const [editing, setEditing] = useState(null);
    const [formData, setFormData] = useState({
        nombre: '', escudo_url: '', color_principal: '#000000', instagram_url: ''
    });

    const fetchTeams = () => {
        fetch('api/admin/teams.php')
            .then(res => res.json())
            .then(data => setTeams(data))
            .catch(err => console.error(err));
    };

    useEffect(() => {
        fetchTeams();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        const url = '/api/admin/teams.php';
        const method = editing ? 'PUT' : 'POST';
        const body = editing ? { ...formData, id_equipo: editing.id_equipo } : formData;

        fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        }).then(() => {
            setEditing(null);
            setFormData({ nombre: '', escudo_url: '', color_principal: '#000000', instagram_url: '' });
            fetchTeams();
        });
    };

    const handleDelete = (id) => {
        if (!window.confirm('¿Seguro? Este equipo desaparecerá de todas las temporadas.')) return;
        fetch(`api/admin/teams.php?id=${id}`, { method: 'DELETE' })
            .then(() => fetchTeams());
    };

    const handleEdit = (t) => {
        setEditing(t);
        setFormData({
            nombre: t.nombre,
            escudo_url: t.escudo_url,
            color_principal: t.color_principal,
            instagram_url: t.instagram_url
        });
    };

    return (
        <div className="container animate-fade-in" style={{ padding: '2rem' }}>
            <Link to="/admin/dashboard" style={{ marginBottom: '2rem', display: 'block', color: 'var(--text-muted)' }}>&larr; Volver al Panel</Link>
            <h1 className="title-gradient" style={{ marginBottom: '2rem' }}>Gestión de Clubes (Global)</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
                {/* Form */}
                <div className="card" style={{ height: 'fit-content' }}>
                    <h2 style={{ marginBottom: '1rem' }}>{editing ? 'Editar Club' : 'Nuevo Club'}</h2>
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div>
                            <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Nombre del Club</label>
                            <input className="input-dark" value={formData.nombre} onChange={e => setFormData({ ...formData, nombre: e.target.value })} required />
                        </div>

                        <div>
                            <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>URL Escudo</label>
                            <input className="input-dark" value={formData.escudo_url} onChange={e => setFormData({ ...formData, escudo_url: e.target.value })} placeholder="https://..." />
                        </div>

                        <div>
                            <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Color Principal</label>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <input type="color" value={formData.color_principal} onChange={e => setFormData({ ...formData, color_principal: e.target.value })} style={{ height: '40px', width: '60px', borderRadius: '4px', border: 'none' }} />
                                <input className="input-dark" value={formData.color_principal} onChange={e => setFormData({ ...formData, color_principal: e.target.value })} style={{ flex: 1 }} />
                            </div>
                        </div>

                        <div>
                            <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Instagram (Opcional)</label>
                            <input className="input-dark" value={formData.instagram_url} onChange={e => setFormData({ ...formData, instagram_url: e.target.value })} />
                        </div>

                        <button className="btn btn-primary" type="submit">{editing ? 'Guardar Cambios' : 'Registrar Club'}</button>
                        {editing && <button type="button" onClick={() => { setEditing(null); setFormData({ nombre: '', escudo_url: '', color_principal: '#000000', instagram_url: '' }); }} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>Cancelar</button>}
                    </form>
                </div>

                {/* List */}
                <div className="card">
                    <h2 style={{ marginBottom: '1rem' }}>Clubes Registrados</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
                        {teams.map(t => (
                            <div key={t.id_equipo} style={{
                                background: 'rgba(255,255,255,0.05)',
                                padding: '1rem',
                                borderRadius: '12px',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: '1rem',
                                borderTop: `4px solid ${t.color_principal}`,
                                position: 'relative'
                            }}>
                                <div style={{ position: 'absolute', top: '10px', right: '10px', display: 'flex', gap: '0.5rem' }}>
                                    <button onClick={() => handleEdit(t)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><Edit size={16} /></button>
                                    <button onClick={() => handleDelete(t.id_equipo)} style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer' }}><Trash size={16} /></button>
                                </div>

                                <img src={t.escudo_url || 'https://via.placeholder.com/60'} alt={t.nombre} style={{ width: '60px', height: '60px', objectFit: 'contain' }} />
                                <div style={{ textAlign: 'center' }}>
                                    <h3 style={{ fontSize: '1.1rem', margin: 0 }}>{t.nombre}</h3>
                                    <Link to={`/admin/team/${t.id_equipo}/players`} style={{ fontSize: '0.8rem', color: 'var(--primary)', marginTop: '0.5rem' }}>Gestionar Jugadores</Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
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
                }
                .input-dark:focus {
                    border-color: var(--primary);
                }
            `}</style>
        </div>
    );
};

export default AdminTeams;
