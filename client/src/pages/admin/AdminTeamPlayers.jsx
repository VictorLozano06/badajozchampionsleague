import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Plus, Trash, ArrowLeft, User } from 'lucide-react';

const AdminTeamPlayers = () => {
    const { id } = useParams(); // id_equipo (global)
    const [players, setPlayers] = useState([]);
    const [teamInfo, setTeamInfo] = useState({ nombre: '' });
    const [formData, setFormData] = useState({
        nombre: '', apellido: '', posicion: 'Jugador', foto_url: '', fecha_nacimiento: ''
    });

    const refresh = () => {
        fetch(`api/admin/players.php?id_equipo=${id}`)
            .then(res => res.json())
            .then(data => setPlayers(data));
    };

    useEffect(() => {
        // Fetch players and team name? 
        // Assuming we pass team name or fetch it separately. For now just fetch players.
        refresh();
        // Fetch team basic info (optional but good for UX)
    }, [id]);

    const handleSubmit = (e) => {
        e.preventDefault();
        fetch('api/admin/players.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...formData, id_equipo: id })
        })
            .then(res => res.json())
            .then(data => {
                if (data.error) {
                    alert('Error: ' + data.error);
                } else {
                    setFormData({ nombre: '', apellido: '', posicion: 'Jugador', foto_url: '', fecha_nacimiento: '' });
                    refresh();
                }
            })
            .catch(err => {
                console.error(err);
                alert('Error al guardar jugador');
            });
    };

    const handleDelete = (playerId) => {
        if (!window.confirm('¿Borrar jugador?')) return;
        fetch(`api/admin/players.php?id=${playerId}`, { method: 'DELETE' })
            .then(() => refresh());
    };

    return (
        <div className="container animate-fade-in" style={{ padding: '2rem' }}>
            <Link to="/admin/teams" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--text-muted)' }}>
                <ArrowLeft size={18} /> Volver a Clubes
            </Link>

            <h1 className="title-gradient" style={{ marginBottom: '2rem' }}>Plantilla del Club</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                <div className="card">
                    <h2 style={{ marginBottom: '1rem' }}>Jugadores Registrados</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {players.map(p => (
                            <div key={p.id_jugador} style={{
                                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    {p.foto_url ? <img src={p.foto_url} width="40" height="40" style={{ borderRadius: '50%', objectFit: 'cover' }} /> : <User size={24} />}
                                    <div>
                                        <strong>{p.nombre} {p.apellido}</strong>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>{p.posicion}</div>
                                    </div>
                                </div>
                                <button onClick={() => handleDelete(p.id_jugador)} className="btn" style={{ background: 'var(--accent)', padding: '0.5rem' }}>
                                    <Trash size={16} />
                                </button>
                            </div>
                        ))}
                        {players.length === 0 && <p className="text-muted">Sin jugadores.</p>}
                    </div>
                </div>

                <div className="card" style={{ height: 'fit-content' }}>
                    <h3 style={{ marginBottom: '1rem' }}>Fichar Jugador</h3>
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <input className="input-dark" placeholder="Nombre" value={formData.nombre} onChange={e => setFormData({ ...formData, nombre: e.target.value })} required />
                        <input className="input-dark" placeholder="Apellido" value={formData.apellido} onChange={e => setFormData({ ...formData, apellido: e.target.value })} />
                        <select className="input-dark" value={formData.posicion} onChange={e => setFormData({ ...formData, posicion: e.target.value })}>
                            <option value="Portero">Portero</option>
                            <option value="Defensa">Defensa</option>
                            <option value="Centrocampista">Centrocampista</option>
                            <option value="Delantero">Delantero</option>
                        </select>
                        <input className="input-dark" placeholder="Foto URL" value={formData.foto_url} onChange={e => setFormData({ ...formData, foto_url: e.target.value })} />
                        <button className="btn btn-primary" type="submit"><Plus size={16} /> Añadir</button>
                    </form>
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
        </div>
    );
};

export default AdminTeamPlayers;
