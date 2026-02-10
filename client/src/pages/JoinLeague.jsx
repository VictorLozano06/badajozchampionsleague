import React, { useState } from 'react';
import { Send, CheckCircle, Shield, Briefcase, Phone, Mail, User, Info } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const JoinLeague = () => {
    const [activeForm, setActiveForm] = useState('team'); // 'team' or 'sponsor'
    const [status, setStatus] = useState(null); // success, error

    const [teamData, setTeamData] = useState({
        nombre_equipo: '',
        responsable: '',
        telefono: '',
        email: '',
        mensaje: ''
    });

    const [sponsorData, setSponsorData] = useState({
        empresa: '',
        contacto: '',
        telefono: '',
        email: '',
        interes: 'general'
    });

    const handleSubmit = (e, type) => {
        e.preventDefault();
        const data = type === 'team' ? teamData : sponsorData;

        // Simulación de envío
        fetch('api/join_request.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ type, ...data })
        })
            .then(res => res.json())
            .then(data => {
                if (data.status === 'success') setStatus('success');
                else setStatus('error');
            })
            .catch(() => setStatus('error'));
    };

    if (status === 'success') {
        return (
            <div className="container animate-fade-in" style={{ textAlign: 'center', padding: '4rem 0' }}>
                <div style={{ color: 'var(--primary)', marginBottom: '1rem' }}><CheckCircle size={64} /></div>
                <h1>¡Solicitud Enviada!</h1>
                <p style={{ color: 'var(--text-muted)', maxWidth: '500px', margin: '1rem auto' }}>
                    Hemos recibido tu interés correctamente. El equipo de la Liga BCL se pondrá en contacto contigo a través del teléfono o email facilitado muy pronto.
                </p>
                <button onClick={() => setStatus(null)} className="btn btn-primary" style={{ marginTop: '2rem' }}>Volver</button>
            </div>
        )
    }

    return (
        <div className="container animate-fade-in" style={{ paddingBottom: '4rem' }}>
            <Helmet>
                <title>Inscríbete | Liga BCL Badajoz</title>
                <meta name="description" content="Inscribe a tu equipo o conviértete en patrocinador oficial de la Liga BCL en Badajoz. Únete a la mayor comunidad de fútbol 7." />
            </Helmet>

            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 className="title-gradient" style={{ fontSize: '3rem', marginBottom: '1rem' }}>Únete a la Competición</h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Elige cómo quieres formar parte de la familia BCL</p>
            </div>

            {/* Selector de tipo */}
            <div style={{
                display: 'flex',
                gap: '1rem',
                justifyContent: 'center',
                marginBottom: '3rem'
            }}>
                <button
                    onClick={() => setActiveForm('team')}
                    className={`btn ${activeForm === 'team' ? 'btn-primary' : ''}`}
                    style={{
                        flex: 1,
                        maxWidth: '250px',
                        padding: '1.5rem',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '0.5rem',
                        background: activeForm === 'team' ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                        border: '1px solid ' + (activeForm === 'team' ? 'var(--primary)' : 'rgba(255,255,255,0.1)')
                    }}
                >
                    <Shield size={32} />
                    <span style={{ fontWeight: 'bold' }}>INSCRIBIR EQUIPO</span>
                </button>
                <button
                    onClick={() => setActiveForm('sponsor')}
                    className={`btn ${activeForm === 'sponsor' ? 'btn-primary' : ''}`}
                    style={{
                        flex: 1,
                        maxWidth: '250px',
                        padding: '1.5rem',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '0.5rem',
                        background: activeForm === 'sponsor' ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                        border: '1px solid ' + (activeForm === 'sponsor' ? 'var(--primary)' : 'rgba(255,255,255,0.1)')
                    }}
                >
                    <Briefcase size={32} />
                    <span style={{ fontWeight: 'bold' }}>PATROCINADOR</span>
                </button>
            </div>

            <div style={{ maxWidth: '700px', margin: '0 auto' }}>
                {activeForm === 'team' ? (
                    <div className="card animate-scale-in" style={{ padding: '2.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                            <Shield color="var(--primary)" size={24} />
                            <h2 style={{ margin: 0 }}>Registro de Nuevo Equipo</h2>
                        </div>
                        <form onSubmit={(e) => handleSubmit(e, 'team')} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <div style={{ gridColumn: '1 / -1' }}>
                                <label className="form-label"><Shield size={14} /> Nombre del Equipo</label>
                                <input className="input-dark" required placeholder="Ej. Badajoz City FC" value={teamData.nombre_equipo} onChange={e => setTeamData({ ...teamData, nombre_equipo: e.target.value })} />
                            </div>
                            <div>
                                <label className="form-label"><User size={14} /> Responsable</label>
                                <input className="input-dark" required placeholder="Nombre del capitán" value={teamData.responsable} onChange={e => setTeamData({ ...teamData, responsable: e.target.value })} />
                            </div>
                            <div>
                                <label className="form-label"><Phone size={14} /> Teléfono</label>
                                <input className="input-dark" required type="tel" placeholder="600 000 000" value={teamData.telefono} onChange={e => setTeamData({ ...teamData, telefono: e.target.value })} />
                            </div>
                            <div style={{ gridColumn: '1 / -1' }}>
                                <label className="form-label"><Mail size={14} /> Email de contacto</label>
                                <input className="input-dark" required type="email" placeholder="email@ejemplo.com" value={teamData.email} onChange={e => setTeamData({ ...teamData, email: e.target.value })} />
                            </div>
                            <div style={{ gridColumn: '1 / -1' }}>
                                <label className="form-label"><Info size={14} /> Comentarios adicionales</label>
                                <textarea className="input-dark" style={{ minHeight: '100px' }} placeholder="Háblanos un poco de tu equipo..." value={teamData.mensaje} onChange={e => setTeamData({ ...teamData, mensaje: e.target.value })} />
                            </div>
                            <div style={{ gridColumn: '1 / -1', marginTop: '1rem' }}>
                                <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '1rem' }}>
                                    Enviar Inscripción <Send size={18} />
                                </button>
                            </div>
                        </form>
                    </div>
                ) : (
                    <div className="card animate-scale-in" style={{ padding: '2.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                            <Briefcase color="var(--primary)" size={24} />
                            <h2 style={{ margin: 0 }}>Forma parte de nuestros patrocinadores</h2>
                        </div>
                        <form onSubmit={(e) => handleSubmit(e, 'sponsor')} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <div style={{ gridColumn: '1 / -1' }}>
                                <label className="form-label"><Briefcase size={14} /> Empresa / Marca</label>
                                <input className="input-dark" required placeholder="Nombre comercial" value={sponsorData.empresa} onChange={e => setSponsorData({ ...sponsorData, empresa: e.target.value })} />
                            </div>
                            <div>
                                <label className="form-label"><User size={14} /> Persona de Contacto</label>
                                <input className="input-dark" required placeholder="Nombre completo" value={sponsorData.contacto} onChange={e => setSponsorData({ ...sponsorData, contacto: e.target.value })} />
                            </div>
                            <div>
                                <label className="form-label"><Phone size={14} /> Teléfono</label>
                                <input className="input-dark" required type="tel" placeholder="600 000 000" value={sponsorData.telefono} onChange={e => setSponsorData({ ...sponsorData, telefono: e.target.value })} />
                            </div>
                            <div style={{ gridColumn: '1 / -1' }}>
                                <label className="form-label"><Mail size={14} /> Email Corporativo</label>
                                <input className="input-dark" required type="email" placeholder="empresa@ejemplo.com" value={sponsorData.email} onChange={e => setSponsorData({ ...sponsorData, email: e.target.value })} />
                            </div>
                            <div style={{ gridColumn: '1 / -1' }}>
                                <label className="form-label"><Info size={14} /> Interés de Patrocinio</label>
                                <select className="input-dark" value={sponsorData.interes} onChange={e => setSponsorData({ ...sponsorData, interes: e.target.value })}>
                                    <option value="general">Patrocinio General</option>
                                    <option value="equipo">Patrocinar un Equipo</option>
                                    <option value="premio">Patrocinar Premios / MVP</option>
                                    <option value="otro">Otros convenios</option>
                                </select>
                            </div>
                            <div style={{ gridColumn: '1 / -1', marginTop: '1rem' }}>
                                <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '1rem' }}>
                                    Solicitar Información <Send size={18} />
                                </button>
                            </div>
                        </form>
                    </div>
                )}
            </div>

            <style>{`
                .form-label {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    margin-bottom: 0.75rem;
                    font-weight: 600;
                    color: var(--text-muted);
                    font-size: 0.9rem;
                }
                .input-dark {
                    width: 100%;
                    padding: 1rem;
                    border-radius: 12px;
                    border: 1px solid var(--border);
                    background: rgba(0,0,0,0.4);
                    color: white;
                    outline: none;
                    transition: border-color 0.3s, background 0.3s;
                }
                .input-dark:focus {
                    border-color: var(--primary);
                    background: rgba(0,0,0,0.6);
                }
                @media (max-width: 600px) {
                    form { grid-template-columns: 1fr !important; }
                }
            `}</style>
        </div>
    );
};

export default JoinLeague;
