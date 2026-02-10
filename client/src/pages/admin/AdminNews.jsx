import React, { useEffect, useState } from 'react';
import { Newspaper, Plus, Trash2, Edit, Save, X, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminNews = () => {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(null); // id of the news being edited
    const [formData, setFormData] = useState({
        titulo: '',
        contenido: '',
        imagen_url: ''
    });
    const [showForm, setShowForm] = useState(false);

    useEffect(() => {
        fetchNews();
    }, []);

    const fetchNews = () => {
        setLoading(true);
        fetch('api/admin/news_mgmt.php')
            .then(res => res.json())
            .then(data => {
                setNews(Array.isArray(data) ? data : []);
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
        const payload = editing ? { ...formData, id_noticia: editing, action } : { ...formData, action };

        fetch('api/admin/news_mgmt.php', {
            method: 'POST',
            body: JSON.stringify(payload)
        })
            .then(res => res.json())
            .then(data => {
                if (data.error) {
                    alert('Error: ' + data.error);
                } else {
                    alert(data.message);
                    setEditing(null);
                    setShowForm(false);
                    setFormData({ titulo: '', contenido: '', imagen_url: '' });
                    fetchNews();
                }
            })
            .catch(err => {
                alert('Error de conexión al guardar');
                console.error(err);
            });
    };

    const handleDelete = (id) => {
        if (!window.confirm('¿Seguro que quieres borrar esta noticia?')) return;
        fetch('api/admin/news_mgmt.php', {
            method: 'POST',
            body: JSON.stringify({ action: 'delete', id_noticia: id })
        })
            .then(res => res.json())
            .then(data => {
                alert(data.message || 'Noticia eliminada');
                fetchNews();
            });
    };

    const startEdit = (item) => {
        setEditing(item.id_noticia);
        setFormData({
            titulo: item.titulo,
            contenido: item.contenido,
            imagen_url: item.imagen_url || ''
        });
        setShowForm(true);
    };

    return (
        <div className="container animate-fade-in" style={{ padding: '2rem 1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Link to="/admin/dashboard" style={{ color: 'var(--text-muted)' }}><ArrowLeft /></Link>
                    <h1 className="title-gradient">Gestión de Noticias</h1>
                </div>
                {!showForm && (
                    <button className="btn btn-primary" onClick={() => { setShowForm(true); setEditing(null); setFormData({ titulo: '', contenido: '', imagen_url: '' }); }}>
                        <Plus size={18} /> Nueva Noticia
                    </button>
                )}
            </div>

            {showForm && (
                <div className="card" style={{ marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                        <h3>{editing ? 'Editar Noticia' : 'Nueva Noticia'}</h3>
                        <button onClick={() => setShowForm(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><X /></button>
                    </div>
                    <form onSubmit={handleSave} style={{ display: 'grid', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Título</label>
                            <input className="input-dark" value={formData.titulo} onChange={e => setFormData({ ...formData, titulo: e.target.value })} required />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Contenido (HTML permitido)</label>
                            <textarea className="input-dark" rows="12" value={formData.contenido} onChange={e => setFormData({ ...formData, contenido: e.target.value })} required style={{ resize: 'vertical' }} />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Imagen URL (Opcional)</label>
                            <input className="input-dark" value={formData.imagen_url} onChange={e => setFormData({ ...formData, imagen_url: e.target.value })} placeholder="https://ejemplo.com/imagen.jpg" />
                        </div>
                        <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
                            <button className="btn btn-primary" type="submit" style={{ flex: 1, justifyContent: 'center' }}>
                                <Save size={18} /> {editing ? 'Actualizar Noticia' : 'Publicar Noticia'}
                            </button>
                            <button className="btn" type="button" onClick={() => setShowForm(false)} style={{ background: 'rgba(255,255,255,0.05)' }}>
                                Cancelar
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                {loading ? (
                    <p style={{ padding: '2rem', textAlign: 'center' }}>Cargando noticias...</p>
                ) : news.length === 0 ? (
                    <p style={{ padding: '2rem', textAlign: 'center' }}>No hay noticias publicadas.</p>
                ) : (
                    <div className="table-responsive">
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
                                    <th style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>FECHA</th>
                                    <th style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>TÍTULO</th>
                                    <th style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.85rem', textAlign: 'right' }}>ACCIONES</th>
                                </tr>
                            </thead>
                            <tbody>
                                {news.map(item => (
                                    <tr key={item.id_noticia} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                                        <td style={{ padding: '1rem', fontSize: '0.85rem' }}>
                                            {item.created_at ? new Date(item.created_at).toLocaleDateString() : 'N/A'}
                                        </td>
                                        <td style={{ padding: '1rem', fontWeight: 'bold' }}>{item.titulo}</td>
                                        <td style={{ padding: '1rem', textAlign: 'right' }}>
                                            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                                <button className="btn" style={{ padding: '0.4rem', background: 'rgba(255,255,255,0.05)' }} onClick={() => startEdit(item)}>
                                                    <Edit size={16} />
                                                </button>
                                                <button className="btn" style={{ padding: '0.4rem', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' }} onClick={() => handleDelete(item.id_noticia)}>
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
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

export default AdminNews;
