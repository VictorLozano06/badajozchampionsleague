import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Trash, Plus, Save, ChevronDown, ChevronRight } from 'lucide-react';

const AdminCompetitionManager = ({ seasonId }) => {
    const navigate = useNavigate();
    const [phases, setPhases] = useState([]);
    const [teams, setTeams] = useState([]);
    const [loading, setLoading] = useState(false);

    // UI State
    const [expandedPhase, setExpandedPhase] = useState(null);
    const [expandedChild, setExpandedChild] = useState(null); // Jornada or Ronda

    // UI State for Match Creation
    const [addingMatchTo, setAddingMatchTo] = useState(null); // { phaseId, childId, type }
    const [matchDraft, setMatchDraft] = useState({ local: '', visit: '', fecha: '', hora: '', lugar: '' });

    const fetchAll = () => {
        setLoading(true);
        Promise.all([
            fetch(`api/admin/phases.php?id_temporada=${seasonId}`).then(res => res.json()),
            fetch(`api/admin/season_teams.php?id_temporada=${seasonId}`).then(res => res.json())
        ]).then(([phasesData, teamsData]) => {
            setPhases(phasesData);
            setTeams(teamsData);
            setLoading(false);
        }).catch(err => {
            console.error(err);
            setLoading(false);
        });
    };

    useEffect(() => {
        fetchAll();
    }, [seasonId]);

    const handleCreatePhase = (tipo) => {
        const nombre = prompt('Nombre de la Fase:', tipo === 'liga' ? 'Liga Regular' : 'Playoffs');
        if (!nombre) return;

        fetch('api/admin/phases.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id_temporada: seasonId, nombre, tipo })
        }).then(() => fetchAll());
    };

    const handleDeletePhase = (id) => {
        if (!window.confirm('¿Borrar esta fase?')) return;
        fetch(`api/admin/phases.php?id=${id}`, { method: 'DELETE' })
            .then(() => fetchAll());
    };

    const handleAddJornada = () => {
        const numero = prompt('Número de Jornada:');
        if (!numero) return;
        fetch('api/admin/jornadas.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ numero, id_temporada: seasonId })
        }).then(() => fetchAll());
    };

    const handleAddRonda = (phaseId) => {
        const nombre = prompt('Nombre de la Ronda (ej: Octavos):');
        if (!nombre) return;
        fetch('api/admin/rounds.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre, id_fase: phaseId, orden: 0, type: 'ronda' })
        }).then(() => fetchAll());
    };

    const submitMatch = (e) => {
        e.preventDefault();
        if (!matchDraft.local || !matchDraft.visit) return alert('Selecciona ambos equipos');
        if (matchDraft.local === matchDraft.visit) return alert('Un equipo no puede jugar contra sí mismo');

        fetch('api/admin/match_manual.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                id_temporada: seasonId,
                id_fase: addingMatchTo.phaseId,
                local: matchDraft.local,
                visit: matchDraft.visit,
                fecha: matchDraft.fecha,
                hora: matchDraft.hora,
                lugar: matchDraft.lugar,
                [addingMatchTo.type === 'liga' ? 'id_jornada' : 'id_ronda']: addingMatchTo.childId
            })
        })
            .then(res => res.json())
            .then(data => {
                if (data.error) {
                    alert('Error al crear el partido: ' + data.error);
                } else {
                    setAddingMatchTo(null);
                    setMatchDraft({ local: '', visit: '', fecha: '', hora: '', lugar: '' });
                    fetchAll();
                }
            })
            .catch(err => alert('Error de red al crear partido'));
    };

    const handleDeleteMatch = (matchId) => {
        if (!window.confirm('¿Borrar este partido?')) return;
        fetch(`api/admin/matches.php?id=${matchId}`, { method: 'DELETE' })
            .then(res => res.json())
            .then(data => {
                if (data.error) alert(data.error);
                fetchAll();
            });
    };

    const handleDeleteJornada = (id) => {
        if (!window.confirm('¿Borrar esta jornada?')) return;
        fetch(`api/admin/jornadas.php?id=${id}`, { method: 'DELETE' })
            .then(() => fetchAll());
    };

    const handleDeleteRonda = (id) => {
        if (!window.confirm('¿Borrar esta ronda/eliminatoria?')) return;
        fetch(`api/admin/rounds.php?id=${id}`, { method: 'DELETE' })
            .then(() => fetchAll());
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2>Estructura de Competición</h2>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-primary" onClick={() => handleCreatePhase('liga')}>+ Fase Regular (Liga)</button>
                        <button className="btn" style={{ background: 'var(--accent)' }} onClick={() => handleCreatePhase('eliminatoria')}>+ Eliminatorias (Playoffs)</button>
                    </div>
                </div>
            </div>

            {loading && <div style={{ textAlign: 'center', padding: '2rem' }} className="animate-pulse">Cargando estructura...</div>}
            {phases.length === 0 && !loading && <p className="text-muted" style={{ textAlign: 'center' }}>Crea una fase para empezar a gestionar los partidos.</p>}

            {phases.map(p => (
                <div key={p.id_fase} className="card" style={{ borderLeft: `5px solid ${p.tipo === 'liga' ? 'var(--primary)' : 'var(--accent)'}` }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div onClick={() => setExpandedPhase(expandedPhase === p.id_fase ? null : p.id_fase)} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            {expandedPhase === p.id_fase ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                            <h3 style={{ margin: 0 }}>{p.nombre}</h3>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            {p.tipo === 'liga' ? (
                                <button className="btn" style={{ background: 'var(--bg-surface)', fontSize: '0.85rem' }} onClick={handleAddJornada}>+ Añadir Jornada</button>
                            ) : (
                                <button className="btn" style={{ background: 'var(--bg-surface)', fontSize: '0.85rem' }} onClick={() => handleAddRonda(p.id_fase)}>+ Añadir Ronda</button>
                            )}
                            <button className="btn" style={{ background: 'rgba(255,0,0,0.1)', color: 'var(--accent)' }} onClick={() => handleDeletePhase(p.id_fase)}><Trash size={16} /></button>
                        </div>
                    </div>

                    {expandedPhase === p.id_fase && (
                        <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', paddingLeft: '1.5rem', borderLeft: '1px solid var(--border)' }}>
                            {(!p.children || p.children.length === 0) && <p className="text-muted" style={{ fontSize: '0.9rem' }}>No hay {p.tipo === 'liga' ? 'jornadas' : 'rondas'} configuradas.</p>}

                            {p.children?.map(child => {
                                const childId = p.tipo === 'liga' ? child.id_jornada : child.id_ronda;
                                const childName = p.tipo === 'liga' ? `Jornada ${child.numero}` : child.nombre;

                                return (
                                    <div key={childId} style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '8px', overflow: 'hidden' }}>
                                        <div style={{ padding: '0.75rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.05)' }}>
                                            <div onClick={() => setExpandedChild(expandedChild === childId ? null : childId)} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                {expandedChild === childId ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                                                <strong>{childName}</strong>
                                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>({child.matches?.length || 0} partidos)</span>
                                            </div>
                                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                <button
                                                    className="btn btn-primary"
                                                    style={{ padding: '0.25rem 0.6rem', fontSize: '0.75rem' }}
                                                    onClick={() => {
                                                        setAddingMatchTo({ phaseId: p.id_fase, childId, type: p.tipo });
                                                        setExpandedChild(childId);
                                                    }}
                                                >
                                                    + Añadir Partido
                                                </button>
                                                <button
                                                    className="btn"
                                                    style={{ background: 'transparent', color: 'var(--accent)', padding: '0.25rem' }}
                                                    onClick={() => p.tipo === 'liga' ? handleDeleteJornada(childId) : handleDeleteRonda(childId)}
                                                >
                                                    <Trash size={14} />
                                                </button>
                                            </div>
                                        </div>

                                        {expandedChild === childId && (
                                            <div style={{ padding: '1rem' }}>
                                                {/* Form matching draft */}
                                                {addingMatchTo?.childId === childId && (
                                                    <form onSubmit={submitMatch} style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'flex-end', border: '1px solid var(--primary)' }}>
                                                        <div style={{ flex: 1 }}>
                                                            <label style={{ fontSize: '0.7rem', display: 'block', marginBottom: '0.3rem', color: 'var(--primary)' }}>EQUIPO LOCAL</label>
                                                            <select className="input-dark" value={matchDraft.local} onChange={e => setMatchDraft({ ...matchDraft, local: e.target.value })} required>
                                                                <option value="">Seleccionar equipo...</option>
                                                                {teams.map(t => <option key={t.id_equipo_temporada} value={t.id_equipo_temporada}>{t.nombre}</option>)}
                                                            </select>
                                                        </div>
                                                        <div style={{ fontSize: '1.2rem', paddingBottom: '0.5rem' }}>VS</div>
                                                        <div style={{ flex: 1 }}>
                                                            <label style={{ fontSize: '0.7rem', display: 'block', marginBottom: '0.3rem', color: 'var(--primary)' }}>EQUIPO VISITANTE</label>
                                                            <select className="input-dark" value={matchDraft.visit} onChange={e => setMatchDraft({ ...matchDraft, visit: e.target.value })} required>
                                                                <option value="">Seleccionar equipo...</option>
                                                                {teams.map(t => <option key={t.id_equipo_temporada} value={t.id_equipo_temporada}>{t.nombre}</option>)}
                                                            </select>
                                                        </div>
                                                        <div style={{ flex: 1 }}>
                                                            <label style={{ fontSize: '0.7rem', display: 'block', marginBottom: '0.3rem', color: 'var(--text-muted)' }}>FECHA</label>
                                                            <input type="date" className="input-dark" value={matchDraft.fecha} onChange={e => setMatchDraft({ ...matchDraft, fecha: e.target.value })} />
                                                        </div>
                                                        <div style={{ flex: 0.5 }}>
                                                            <label style={{ fontSize: '0.7rem', display: 'block', marginBottom: '0.3rem', color: 'var(--text-muted)' }}>HORA</label>
                                                            <input type="time" className="input-dark" value={matchDraft.hora} onChange={e => setMatchDraft({ ...matchDraft, hora: e.target.value })} />
                                                        </div>
                                                        <div style={{ flex: 1 }}>
                                                            <label style={{ fontSize: '0.7rem', display: 'block', marginBottom: '0.3rem', color: 'var(--text-muted)' }}>LUGAR</label>
                                                            <input type="text" className="input-dark" value={matchDraft.lugar} onChange={e => setMatchDraft({ ...matchDraft, lugar: e.target.value })} placeholder="Ej: Campo 1" />
                                                        </div>
                                                        <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem' }}><Save size={18} /></button>
                                                        <button type="button" className="btn" style={{ padding: '0.75rem', background: 'var(--bg-card)' }} onClick={() => setAddingMatchTo(null)}>Cancelar</button>
                                                    </form>
                                                )}

                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                                                    {child.matches?.map(m => (
                                                        <div key={m.id_partido}
                                                            onClick={() => navigate(`/admin/match/${m.id_partido}`)}
                                                            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.85rem', background: 'rgba(255,255,255,0.02)', borderRadius: '6px', borderBottom: '1px solid rgba(255,255,255,0.03)', cursor: 'pointer' }}
                                                            className="match-row-hover"
                                                        >
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flex: 1 }}>
                                                                <div style={{ flex: 1, textAlign: 'right', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.8rem' }}>
                                                                    <span style={{ fontWeight: '500' }}>{m.local_nombre}</span>
                                                                    <div style={{ width: '32px', height: '32px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', padding: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                                        <img src={m.local_escudo} width="24" height="24" alt="" style={{ objectFit: 'contain' }} />
                                                                    </div>
                                                                </div>
                                                                <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 'bold' }}>VS</div>
                                                                <div style={{ flex: 1, textAlign: 'left', display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: '0.8rem' }}>
                                                                    <div style={{ width: '32px', height: '32px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', padding: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                                        <img src={m.visit_escudo} width="24" height="24" alt="" style={{ objectFit: 'contain' }} />
                                                                    </div>
                                                                    <span style={{ fontWeight: '500' }}>{m.visit_nombre}</span>
                                                                </div>
                                                            </div>
                                                            <button onClick={() => handleDeleteMatch(m.id_partido)} style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer', opacity: 0.4, transition: 'opacity 0.2s' }} onMouseEnter={e => e.currentTarget.style.opacity = 1} onMouseLeave={e => e.currentTarget.style.opacity = 0.4} title="Eliminar partido">
                                                                <Trash size={16} />
                                                            </button>
                                                        </div>
                                                    ))}
                                                    {(!child.matches || child.matches.length === 0) && <p className="text-muted" style={{ fontSize: '0.85rem', margin: '1rem 0', textAlign: 'center', fontStyle: 'italic' }}>No hay partidos programados para esta jornada.</p>}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            ))}
            <div className="card" style={{ marginTop: '2rem' }}>
                <h3>Lista de Equipos Inscritos (IDs)</h3>
                <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>Usa estos IDs para añadir partidos manualmente.</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '0.5rem' }}>
                    {teams.map(t => (
                        <div key={t.id_equipo_temporada} style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', fontSize: '0.8rem' }}>
                            <strong>ID: {t.id_equipo_temporada}</strong> - {t.nombre}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AdminCompetitionManager;
