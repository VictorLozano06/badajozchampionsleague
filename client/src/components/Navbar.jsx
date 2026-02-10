import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Trophy, Calendar, Shield, Home, Activity, UserPlus, Search, User, Users, Menu, X } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const handleSearch = (e) => {
    const q = e.target.value;
    setSearchQuery(q);
    if (q.length >= 2) {
      fetch(`api/search.php?q=${encodeURIComponent(q)}`)
        .then(res => res.json())
        .then(data => setResults(data.results || []));
    } else {
      setResults([]);
    }
  };

  const navItems = [
    { name: 'Inicio', path: '/', icon: <Home size={18} /> },
    { name: 'Noticias', path: '/news', icon: <Activity size={18} /> },
    { name: 'Temporadas', path: '/seasons', icon: <Trophy size={18} /> },
    { name: 'Equipos', path: '/teams', icon: <Shield size={18} /> },
    { name: 'Únete', path: '/join', icon: <UserPlus size={18} /> },
    { name: 'Mercado', path: '/market', icon: <Users size={18} /> },
  ];

  return (
    <nav className="glass" style={{
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      padding: '0.75rem 0'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '1rem'
      }}>
        <Link to="/" style={{
          fontSize: '1.5rem',
          fontWeight: 'bold',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          minWidth: 'fit-content'
        }}>
          <span className="title-gradient">LIGA BCL</span>
        </Link>

        {/* SEARCH BAR (Visible en PC y ahora mejor ajustado) */}
        <div style={{ flex: 1, position: 'relative', maxWidth: '400px' }} className="hide-on-mobile">
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Busca equipo o jugador..."
              value={searchQuery}
              onChange={handleSearch}
              onFocus={() => setSearchOpen(true)}
              onBlur={() => setTimeout(() => setSearchOpen(false), 200)}
              style={{
                width: '100%',
                padding: '0.6rem 1rem 0.6rem 2.8rem',
                borderRadius: '20px',
                border: '1px solid var(--border)',
                background: 'rgba(255,255,255,0.05)',
                color: 'white',
                outline: 'none',
                fontSize: '0.9rem',
                transition: 'all 0.3s'
              }}
            />
          </div>

          {searchOpen && results.length > 0 && (
            <div style={{
              position: 'absolute',
              top: '120%',
              left: 0,
              width: '100%',
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
              overflow: 'hidden',
              zIndex: 1000
            }}>
              {results.map((res, idx) => (
                <Link
                  key={idx}
                  to={`/${res.type}/${res.id}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.75rem 1rem',
                    borderBottom: idx < results.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                    transition: 'background 0.2s'
                  }}
                >
                  <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: '#333', overflow: 'hidden' }}>
                    {res.type === 'team' ? (
                      <img src={res.escudo_url} style={{ width: '100%', height: '100%', objectFit: 'contain' }} alt="" />
                    ) : (
                      res.foto_url ? <img src={res.foto_url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="" /> : <User size={16} style={{ margin: '7px' }} />
                    )}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{res.nombre} {res.apellido || ''}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>
                      {res.type === 'team' ? 'Equipo' : 'Jugador'}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* MENU DESKTOP (Oculto en móvil) */}
        <div className="hide-on-mobile" style={{ display: 'flex', gap: '0.5rem' }}>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: isActive(item.path) ? 'var(--primary)' : 'var(--text-muted)',
                fontWeight: isActive(item.path) ? '600' : '400',
                transition: 'all 0.3s',
                padding: '0.5rem 0.75rem',
                borderRadius: '8px'
              }}
              onMouseOver={e => !isActive(item.path) && (e.currentTarget.style.color = 'white')}
              onMouseOut={e => !isActive(item.path) && (e.currentTarget.style.color = 'var(--text-muted)')}
            >
              {item.icon}
              <span>{item.name}</span>
            </Link>
          ))}
        </div>

        {/* BOTÓN HAMBURGUESA (Solo móvil) */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: 'none',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            padding: '0.5rem',
            display: 'none'
          }}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* DROPDOWN MÓVIL */}
      {menuOpen && (
        <div className="mobile-dropdown animate-fade-in" style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          width: '100%',
          background: 'var(--bg-card)',
          borderBottom: '1px solid var(--border)',
          padding: '1.5rem 1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          zIndex: 999,
          boxShadow: '0 10px 20px rgba(0,0,0,0.5)',
          maxHeight: '90vh',
          overflowY: 'auto'
        }}>
          {/* BUSCADOR DENTRO DEL MENÚ MÓVIL */}
          <div style={{ position: 'relative', width: '100%', marginBottom: '0.5rem' }}>
            <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Buscar equipo o jugador..."
              value={searchQuery}
              onChange={handleSearch}
              style={{
                width: '100%',
                padding: '0.8rem 1rem 0.8rem 3rem',
                borderRadius: '12px',
                border: '1px solid var(--primary)',
                background: 'rgba(255,255,255,0.05)',
                color: 'white',
                outline: 'none',
                fontSize: '1rem'
              }}
            />

            {searchQuery.length >= 2 && results.length > 0 && (
              <div style={{
                marginTop: '0.5rem',
                background: 'rgba(255,255,255,0.03)',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.1)',
                overflow: 'hidden'
              }}>
                {results.map((res, idx) => (
                  <Link
                    key={idx}
                    to={`/${res.type}/${res.id}`}
                    onClick={() => { setMenuOpen(false); setSearchQuery(''); }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      padding: '0.75rem 1rem',
                      borderBottom: idx < results.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                    }}
                  >
                    <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: '#333', overflow: 'hidden' }}>
                      {res.type === 'team' ? (
                        <img src={res.escudo_url} style={{ width: '100%', height: '100%', objectFit: 'contain' }} alt="" />
                      ) : (
                        res.foto_url ? <img src={res.foto_url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="" /> : <User size={16} style={{ margin: '7px' }} />
                      )}
                    </div>
                    <div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'white' }}>{res.nombre}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{res.type === 'team' ? 'Equipo' : 'Jugador'}</div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div style={{ height: '1px', background: 'var(--border)', margin: '0.5rem 0' }}></div>

          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '1rem',
                borderRadius: '12px',
                background: isActive(item.path) ? 'rgba(212, 175, 55, 0.1)' : 'rgba(255,255,255,0.03)',
                color: isActive(item.path) ? 'var(--primary)' : 'white',
                fontWeight: isActive(item.path) ? 'bold' : 'normal',
                border: isActive(item.path) ? '1px solid var(--primary)' : '1px solid transparent'
              }}
            >
              {item.icon}
              <span style={{ fontSize: '1.1rem' }}>{item.name}</span>
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 1024px) {
          .hide-on-mobile {
            display: none !important;
          }
          .mobile-menu-btn {
            display: block !important;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
