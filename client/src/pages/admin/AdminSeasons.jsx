import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash, Settings } from 'lucide-react';

const AdminSeasons = () => {
    const [seasons, setSeasons] = useState([]);
    const [editing, setEditing] = useState(null);
    const [formData, setFormData] = useState({
        nombre: '', ano_inicio: new Date().getFullYear(), ano_fin: new Date().getFullYear() + 1, estado: 'planificada'
    });

    const fetchSeasons = () => {
        fetch('api/admin/seasons.php')
            .then(res => res.json())
            .then(data => setSeasons(Array.isArray(data) ? data : []))
            .catch(err => {
                console.error(err);
                setSeasons([]);
            });
    };

    useEffect(() => {
        fetchSeasons();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        const url = '/api/admin/seasons.php';
        const method = editing ? 'PUT' : 'POST';
        const body = editing ? { ...formData, id_temporada: editing.id_temporada } : formData;

        fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        })
            .then(res => res.json())
            .then(data => {
                if (data.error) {
                    alert('Error: ' + data.error);
                } else {
                    setEditing(null);
                    setFormData({ nombre: '', ano_inicio: new Date().getFullYear(), ano_fin: new Date().getFullYear() + 1, estado: 'planificada' });
                    fetchSeasons();
                }
            })
            .catch(err => {
                console.error(err);
                alert('Error de conexión o servidor');
            });
    };

    const handleDelete = (id) => {
        if (!window.confirm('¿Seguro que quieres eliminar esta temporada? Se borrarán todos sus datos asociados.')) return;
        fetch(`api/admin/seasons.php?id=${id}`, { method: 'DELETE' })
            .then(() => fetchSeasons());
    };

    const handleEdit = (s) => {
        setEditing(s);
        setFormData({
            nombre: s.nombre,
            ano_inicio: s.ano_inicio,
            ano_fin: s.ano_fin,
            estado: s.estado
        });
    };

    return (
        <div className="container animate-fade-in" style={{ padding: '2rem' }}>
            <h1 className="title-gradient" style={{ marginBottom: '2rem' }}>Gestionar Temporadas</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
                {/* Form */}
                <div className="card">
                    <h2 style={{ marginBottom: '1rem' }}>{editing ? 'Editar Temporada' : 'Nueva Temporada'}</h2>
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <input className="input-dark" placeholder="Nombre (ej: Temporada 2024-25)" value={formData.nombre} onChange={e => setFormData({ ...formData, nombre: e.target.value })} required />
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <input className="input-dark" type="number" placeholder="Inicio" value={formData.ano_inicio} onChange={e => setFormData({ ...formData, ano_inicio: e.target.value })} required />
                            <input className="input-dark" type="number" placeholder="Fin" value={formData.ano_fin} onChange={e => setFormData({ ...formData, ano_fin: e.target.value })} required />
                        </div>
                        <select className="input-dark" value={formData.estado} onChange={e => setFormData({ ...formData, estado: e.target.value })}>
                            <option value="planificada">Planificada</option>
                            <option value="activa">Activa</option>
                            <option value="finalizada">Finalizada</option>
                        </select>
                        <button className="btn btn-primary" type="submit">{editing ? 'Actualizar' : 'Crear Temporada'}</button>
                        {editing && <button type="button" onClick={() => setEditing(null)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>Cancelar</button>}
                    </form>
                </div>

                {/* List */}
                <div className="card">
                    <h2 style={{ marginBottom: '1rem' }}>Listado</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {seasons.map(s => (
                            <div key={s.id_temporada} style={{
                                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px'
                            }}>
                                <div>
                                    <h3 style={{ margin: 0 }}>{s.nombre}</h3>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{s.estado.toUpperCase()} • {s.ano_inicio}-{s.ano_fin}</span>
                                </div>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <Link to={`/admin/season/${s.id_temporada}`} className="btn" style={{ padding: '0.5rem', background: 'var(--primary)' }} title="Gestionar">
                                        <Settings size={18} color="white" />
                                    </Link>
                                    <button onClick={() => handleEdit(s)} className="btn" style={{ padding: '0.5rem', background: 'var(--text-muted)' }}><Edit size={18} /></button>
                                    <button onClick={() => handleDelete(s.id_temporada)} className="btn" style={{ padding: '0.5rem', background: 'var(--accent)' }}><Trash size={18} /></button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
                .input-dark {
                    padding: 0.75rem;
                    border-radius: 8px;
                    border: 1px solid var(--border);
                    background: rgba(0,0,0,0.3);
                    color: white;
                    outline: none;
                }
                .input-dark:focus {
                    border-color: var(--primary);
                }
            `}</style>
        </div>
    );
};

export default AdminSeasons;
