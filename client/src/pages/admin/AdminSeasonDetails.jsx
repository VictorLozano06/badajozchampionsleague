import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Plus, Trash, ArrowLeft, Users, Shield } from 'lucide-react';
import AdminCompetitionManager from './AdminCompetitionManager';

const AdminSeasonDetails = () => {
    const { id } = useParams();
    const [seasonTeams, setSeasonTeams] = useState([]);
    const [allTeams, setAllTeams] = useState([]);
    const [selectedTeam, setSelectedTeam] = useState('');
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('teams');

    const fetchData = () => {
        setLoading(true);
        // Fetch teams in season
        fetch(`api/admin/season_teams.php?id_temporada=${id}`)
            .then(res => res.json())
            .then(data => {
                setSeasonTeams(Array.isArray(data) ? data : []);
                // Fetch all global teams to populate selector
                return fetch('api/admin/teams.php');
            })
            .then(res => res.json())
            .then(data => {
                setAllTeams(Array.isArray(data) ? data : []);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchData();
    }, [id]);

    const handleAddTeam = () => {
        if (!selectedTeam) return;

        fetch('api/admin/season_teams.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                id_temporada: id,
                id_equipo: selectedTeam
            })
        })
            .then(res => res.json())
            .then(data => {
                if (data.error) {
                    alert(data.error);
                } else {
                    fetchData();
                    setSelectedTeam('');
                }
            });
    };

    const handleRemoveTeam = (id_et) => {
        if (!window.confirm('¿Quitar equipo de esta temporada?')) return;
        fetch(`api/admin/season_teams.php?id=${id_et}`, { method: 'DELETE' })
            .then(() => fetchData());
    };

    // Filter available teams (not already in season)
    const availableTeams = allTeams.filter(t => !seasonTeams.find(st => st.id_equipo === t.id_equipo));

    return (
        <div className="container animate-fade-in" style={{ padding: '2rem' }}>
            <Link to="/admin/seasons" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--text-muted)' }}>
                <ArrowLeft size={18} /> Volver a Temporadas
            </Link>

            <h1 className="title-gradient" style={{ marginBottom: '2rem' }}>Gestión de Temporada</h1>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--border)' }}>
                <button
                    onClick={() => setActiveTab('teams')}
                    style={{
                        padding: '1rem 2rem',
                        background: 'transparent',
                        border: 'none',
                        borderBottom: activeTab === 'teams' ? '2px solid var(--primary)' : '2px solid transparent',
                        color: activeTab === 'teams' ? 'var(--primary)' : 'var(--text-muted)',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        fontSize: '1.1rem'
                    }}
                >
                    Equipos
                </button>
                <button
                    onClick={() => setActiveTab('competition')}
                    style={{
                        padding: '1rem 2rem',
                        background: 'transparent',
                        border: 'none',
                        borderBottom: activeTab === 'competition' ? '2px solid var(--primary)' : '2px solid transparent',
                        color: activeTab === 'competition' ? 'var(--primary)' : 'var(--text-muted)',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        fontSize: '1.1rem'
                    }}
                >
                    Competición (Partidos)
                </button>
            </div>

            {activeTab === 'teams' ? (
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                    {/* Team List */}
                    <div className="card">
                        <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Shield color="var(--primary)" /> Equipos Participantes
                        </h2>

                        {seasonTeams.length === 0 ? <p className="text-muted">No hay equipos en esta temporada.</p> : (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
                                {seasonTeams.map(t => (
                                    <div key={t.id_equipo_temporada} style={{
                                        background: 'rgba(255,255,255,0.05)',
                                        padding: '1rem',
                                        borderRadius: '8px',
                                        position: 'relative',
                                        borderTop: `3px solid ${t.color_principal}`
                                    }}>
                                        <button
                                            onClick={() => handleRemoveTeam(t.id_equipo_temporada)}
                                            style={{
                                                position: 'absolute', top: '5px', right: '5px',
                                                background: 'transparent', border: 'none', color: 'var(--accent)', cursor: 'pointer'
                                            }}
                                        >
                                            <Trash size={16} />
                                        </button>

                                        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                                            <img src={t.escudo_url} width="48" height="48" style={{ objectFit: 'contain' }} />
                                            <h3 style={{ fontSize: '1.1rem', margin: '0.5rem 0' }}>{t.nombre}</h3>
                                        </div>

                                        <Link to={`/admin/season/${id}/team/${t.id_equipo_temporada}`} className="btn" style={{ width: '100%', justifyContent: 'center', fontSize: '0.9rem', background: 'var(--bg-surface)' }}>
                                            <Users size={16} /> Gestionar Plantilla
                                        </Link>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Add Team Panel */}
                    <div className="card" style={{ height: 'fit-content' }}>
                        <h3 style={{ marginBottom: '1rem' }}>Añadir Equipo</h3>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                            Selecciona un equipo de la base de datos global para añadirlo a esta temporada.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <select
                                className="input-dark"
                                value={selectedTeam}
                                onChange={(e) => setSelectedTeam(e.target.value)}
                            >
                                <option value="">-- Seleccionar Equipo --</option>
                                {availableTeams.map(t => (
                                    <option key={t.id_equipo} value={t.id_equipo}>{t.nombre}</option>
                                ))}
                            </select>
                            <button className="btn btn-primary" onClick={handleAddTeam} disabled={!selectedTeam}>
                                <Plus size={18} /> Añadir a Temporada
                            </button>
                        </div>

                        <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--border)' }}>
                            <h4 style={{ marginBottom: '0.5rem' }}>¿El equipo no existe?</h4>
                            <Link to="/admin/teams" className="btn" style={{ background: 'transparent', border: '1px solid var(--border)', width: '100%', justifyContent: 'center' }}>
                                Crear Nuevo Equipo Global
                            </Link>
                        </div>
                    </div>
                </div>
            ) : (
                <AdminCompetitionManager seasonId={id} />
            )}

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

export default AdminSeasonDetails;
