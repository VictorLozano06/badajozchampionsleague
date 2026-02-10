import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trophy, Users, Calendar, LogOut, Settings, Newspaper, Megaphone } from 'lucide-react';

const AdminDashboard = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('admin_auth');
        navigate('/admin');
    };

    return (
        <div className="container animate-fade-in" style={{ padding: '2rem 1rem' }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '3rem',
                flexWrap: 'wrap',
                gap: '1rem'
            }}>
                <h1 className="title-gradient" style={{ fontSize: '2.5rem', margin: 0 }}>Administración</h1>
                <button onClick={handleLogout} className="btn" style={{ background: 'rgba(244, 63, 94, 0.2)', color: 'var(--accent)' }}>
                    <LogOut size={18} /> Cerrar Sesión
                </button>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '2rem'
            }}>
                <AdminCard
                    title="Temporadas"
                    icon={<Trophy size={32} color="var(--primary)" />}
                    desc="Crear, editar y gestionar fases (Liga/Playoffs)."
                    link="/admin/seasons"
                />
                <AdminCard
                    title="Equipos"
                    icon={<Users size={32} color="#34d399" />}
                    desc="Gestionar clubes, escudos e información."
                    link="/admin/teams"
                />
                <AdminCard
                    title="Noticias"
                    icon={<Newspaper size={32} color="#fbbf24" />}
                    desc="Publicar resultados, crónicas y novedades."
                    link="/admin/news"
                />
                <AdminCard
                    title="Patrocinadores"
                    icon={<Megaphone size={32} color="#60a5fa" />}
                    desc="Configurar banners y logos publicitarios."
                    link="/admin/sponsors"
                />
                <AdminCard
                    title="Configuración"
                    icon={<Settings size={32} color="var(--text-muted)" />}
                    desc="Opciones generales de la liga."
                    link="/admin/settings"
                />
            </div>
        </div>
    );
};

const AdminCard = ({ title, icon, desc, link }) => (
    <Link to={link} className="card" style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        textDecoration: 'none',
        color: 'inherit',
        cursor: 'pointer'
    }}>
        <div style={{
            width: '50px',
            height: '50px',
            borderRadius: '12px',
            background: 'rgba(255,255,255,0.05)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            {icon}
        </div>
        <h3 style={{ fontSize: '1.5rem', margin: 0 }}>{title}</h3>
        <p style={{ color: 'var(--text-muted)' }}>{desc}</p>
    </Link>
);

export default AdminDashboard;
