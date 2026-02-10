import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Plus, Trash, ArrowLeft, User, Edit2 } from 'lucide-react';

const AdminSquad = () => {
    const { id, teamId } = useParams(); // id is seasonId, teamId is id_equipo_temporada
    const [players, setPlayers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        nombre: '', apellido: '', posicion: 'Jugador', foto_url: ''
    });
    const [bulkText, setBulkText] = useState('');
    const [bulkLoading, setBulkLoading] = useState(false);
    const [isEditing, setIsEditing] = useState(null); // id_jugador being edited

    const refresh = () => {
        setLoading(true);
        fetch(`api/admin/squad.php?id_equipo_temporada=${teamId}`)
            .then(res => res.json())
            .then(data => {
                setPlayers(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    };

    useEffect(() => {
        refresh();
    }, [teamId]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const url = '/api/admin/squad.php';
        const method = isEditing ? 'PUT' : 'POST';
        const body = isEditing
            ? { ...formData, id_jugador: isEditing }
            : { ...formData, id_equipo_temporada: teamId };

        fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        })
            .then(res => res.json())
            .then(() => {
                setFormData({ nombre: '', apellido: '', posicion: 'Jugador', foto_url: '' });
                setIsEditing(null);
                refresh();
            });
    };

    const handleEdit = (p) => {
        setIsEditing(p.id_jugador);
        setFormData({
            nombre: p.nombre,
            apellido: p.apellido,
            posicion: p.posicion,
            foto_url: p.foto_url || ''
        });
    };

    const cancelEdit = () => {
        setIsEditing(null);
        setFormData({ nombre: '', apellido: '', posicion: 'Jugador', foto_url: '' });
    };

    const handleDelete = (id) => {
        if (!window.confirm('¿Eliminar jugador de este equipo?')) return;
        fetch(`api/admin/squad.php?id=${id}`, { method: 'DELETE' })
            .then(() => refresh());
    };

    const handleBulkSubmit = (e) => {
        e.preventDefault();
        if (!bulkText.trim()) return;

        setBulkLoading(true);
        fetch('api/admin/bulk_players.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                id_equipo_temporada: teamId,
                id_temporada: id,
                text: bulkText
            })
        })
            .then(res => res.json())
            .then(data => {
                setBulkLoading(false);
                if (data.error) alert(data.error);
                else {
                    alert(data.message);
                    setBulkText('');
                    refresh();
                }
            })
            .catch(err => {
                setBulkLoading(false);
                alert('Error de red al importar jugadores');
            });
    };

    return (
        <div className="container animate-fade-in" style={{ padding: '2rem' }}>
            <Link to={`/admin/season/${id}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--text-muted)' }}>
                <ArrowLeft size={18} /> Volver a Temporada
            </Link>

            <h1 className="title-gradient" style={{ marginBottom: '2rem' }}>Gestión de Plantilla</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                <div className="card">
                    <h2 style={{ marginBottom: '1rem' }}>Lista de Jugadores</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {players.map(p => (
                            <div key={p.id_jugador_equipo_temporada} style={{
                                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#333', overflow: 'hidden' }}>
                                        {p.foto_url ? <img src={p.foto_url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <User style={{ margin: '8px', color: '#666' }} />}
                                    </div>
                                    <div>
                                        <div style={{ fontWeight: 'bold' }}>{p.nombre} {p.apellido}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>{p.posicion}</div>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <button onClick={() => handleEdit(p)} className="btn" style={{ background: 'rgba(255,255,255,0.1)', padding: '0.5rem' }} title="Editar">
                                        <Edit2 size={16} />
                                    </button>
                                    <button onClick={() => handleDelete(p.id_jugador_equipo_temporada)} className="btn" style={{ background: 'var(--accent)', padding: '0.5rem' }} title="Eliminar">
                                        <Trash size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                        {players.length === 0 && <p className="text-muted">Aún no hay jugadores registrados.</p>}
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div className="card" style={{ height: 'fit-content', border: isEditing ? '1px solid var(--primary)' : 'none' }}>
                        <h3 style={{ marginBottom: '1rem' }}>{isEditing ? 'Editar Jugador' : 'Añadir Nuevo Jugador'}</h3>
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <input className="input-dark" placeholder="Nombre" value={formData.nombre} onChange={e => setFormData({ ...formData, nombre: e.target.value })} required />
                            <input className="input-dark" placeholder="Apellido" value={formData.apellido} onChange={e => setFormData({ ...formData, apellido: e.target.value })} />

                            <select className="input-dark" value={formData.posicion} onChange={e => setFormData({ ...formData, posicion: e.target.value })}>
                                <option value="Portero">Portero</option>
                                <option value="Defensa">Defensa</option>
                                <option value="Centrocampista">Centrocampista</option>
                                <option value="Delantero">Delantero</option>
                            </select>
                            <input className="input-dark" placeholder="URL Foto (Opcional)" value={formData.foto_url} onChange={e => setFormData({ ...formData, foto_url: e.target.value })} />

                            <button className="btn btn-primary" type="submit">
                                {isEditing ? 'Guardar Cambios' : 'Añadir Jugador'}
                            </button>
                            {isEditing && (
                                <button className="btn" type="button" onClick={cancelEdit} style={{ background: 'rgba(255,255,255,0.05)' }}>
                                    Cancelar
                                </button>
                            )}
                        </form>
                    </div>

                    <div className="card" style={{ height: 'fit-content', border: '1px solid var(--primary)' }}>
                        <h3 style={{ marginBottom: '0.5rem', color: 'var(--primary)' }}>Registro Masivo</h3>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                            Formato: <strong>Nombre, Apellido, Posición</strong> (uno por línea)
                        </p>
                        <form onSubmit={handleBulkSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <textarea
                                className="input-dark"
                                style={{ minHeight: '150px', resize: 'vertical', fontFamily: 'monospace', fontSize: '0.85rem' }}
                                placeholder="Lionel, Messi, Delantero&#10;Cristiano, Ronaldo, Delantero&#10;Luka, Modric, Centrocampista"
                                value={bulkText}
                                onChange={e => setBulkText(e.target.value)}
                                required
                            />
                            <button className="btn" type="submit" disabled={bulkLoading} style={{ background: 'var(--primary)', color: '#000', fontWeight: 'bold' }}>
                                {bulkLoading ? 'Importando...' : 'Importar Lista'}
                            </button>
                        </form>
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
            `}</style>
        </div >
    );
};

export default AdminSquad;
