import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const LANG_TABS = [
  { code: 'en', label: 'English (Required)' },
  { code: 'am', label: 'አማርኛ (Optional)' },
  { code: 'ao', label: 'Afaan Oromo (Optional)' },
  { code: 'hr', label: 'ሐረሪ ሲናን (Optional)' },
];

const EMPTY_FORM = {
  date: new Date().toISOString().slice(0, 10),
  category_en: 'Institution News',
  category_am: '',
  category_ao: '',
  category_hr: '',
  title_en: '',
  title_am: '',
  title_ao: '',
  title_hr: '',
  summary_en: '',
  summary_am: '',
  summary_ao: '',
  summary_hr: '',
  content_en: '',
  content_am: '',
  content_ao: '',
  content_hr: '',
};

export default function NewsAdmin() {
  const [password, setPassword] = useState(() => sessionStorage.getItem('hmfi_admin_pass') || '');
  const [authed, setAuthed] = useState(false);
  const [authError, setAuthError] = useState('');
  const [activeLang, setActiveLang] = useState('en');
  const [form, setForm] = useState(EMPTY_FORM);
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [busy, setBusy] = useState(false);

  const loadPosts = async () => {
    try {
      const res = await fetch('/api/news.php');
      if (res.ok) {
        const data = await res.json();
        setPosts(data.posts || []);
      }
    } catch {
      // ignore if PHP backend not running
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setBusy(true);
    try {
      const body = new URLSearchParams({ action: 'auth', password });
      const res = await fetch('/api/news.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      if (res.ok) {
        sessionStorage.setItem('hmfi_admin_pass', password);
        setAuthed(true);
        loadPosts();
      } else {
        const err = await res.json().catch(() => ({}));
        setAuthError(err.error || 'Invalid password');
      }
    } catch {
      setAuthError('Could not reach /api/news.php. Make sure PHP is running.');
    } finally {
      setBusy(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    setImageFile(file || null);
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      setPreviewUrl('');
    }
  };

  const handlePublish = async (e) => {
    e.preventDefault();
    setStatus({ type: '', text: '' });
    setBusy(true);

    try {
      const fd = new FormData();
      fd.append('action', 'create');
      fd.append('password', password);
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (imageFile) {
        fd.append('image', imageFile);
      }

      const res = await fetch('/api/news.php', {
        method: 'POST',
        body: fd,
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok) {
        setPosts(data.posts || []);
        setForm({ ...EMPTY_FORM, date: new Date().toISOString().slice(0, 10) });
        setImageFile(null);
        setPreviewUrl('');
        setStatus({ type: 'success', text: 'News post published successfully!' });
      } else {
        setStatus({ type: 'danger', text: data.error || 'Failed to publish post.' });
      }
    } catch {
      setStatus({ type: 'danger', text: 'Network error while publishing post.' });
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this news post?')) return;
    setBusy(true);
    try {
      const body = new URLSearchParams({ action: 'delete', password, id });
      const res = await fetch('/api/news.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setPosts(data.posts || []);
      }
    } finally {
      setBusy(false);
    }
  };

  if (!authed) {
    return (
      <>
        <div className="container-fluid bg-dark">
          <div className="container text-center py-3" style={{ maxWidth: '900px' }}>
            <h4 className="text-white display-6">News Admin</h4>
          </div>
        </div>
        <div className="container py-5" style={{ maxWidth: '460px' }}>
          <div className="card shadow-sm border-0 p-4">
            <h4 className="text-primary mb-3">Admin Sign In</h4>
            {authError && <div className="alert alert-danger">{authError}</div>}
            <form onSubmit={handleLogin}>
              <label htmlFor="admin-pass" className="form-label">
                Admin Password
              </label>
              <input
                id="admin-pass"
                type="password"
                className="form-control mb-3"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="submit" disabled={busy} className="btn btn-primary w-100 py-2">
                {busy ? 'Checking...' : 'Sign In'}
              </button>
            </form>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="container-fluid bg-dark">
        <div className="container text-center py-3" style={{ maxWidth: '900px' }}>
          <h4 className="text-white display-6">News Admin Dashboard</h4>
          <Link to="/news" className="btn btn-outline-light btn-sm mt-2">
            View Public News Page
          </Link>
        </div>
      </div>

      <div className="container py-5">
        <div className="row g-5">
          <div className="col-lg-7">
            <div className="card shadow-sm border-0 p-4">
              <h4 className="text-primary mb-3">Publish New Post</h4>
              {status.text && (
                <div className={`alert alert-${status.type}`}>{status.text}</div>
              )}

              <form onSubmit={handlePublish}>
                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <label className="form-label">Publish Date</label>
                    <input
                      type="date"
                      className="form-control"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Featured Image (JPG, PNG, WebP)</label>
                    <input
                      type="file"
                      accept="image/*"
                      className="form-control"
                      onChange={handleImageChange}
                    />
                  </div>
                </div>

                {previewUrl && (
                  <div className="mb-3">
                    <img
                      src={previewUrl}
                      alt="Preview"
                      className="img-fluid rounded"
                      style={{ maxHeight: '220px', objectFit: 'cover' }}
                    />
                  </div>
                )}

                <ul className="nav nav-tabs mb-3">
                  {LANG_TABS.map((tab) => (
                    <li className="nav-item" key={tab.code}>
                      <button
                        type="button"
                        className={`nav-link ${activeLang === tab.code ? 'active' : ''}`}
                        onClick={() => setActiveLang(tab.code)}
                      >
                        {tab.label}
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="mb-3">
                  <label className="form-label">Category ({activeLang.toUpperCase()})</label>
                  <input
                    type="text"
                    className="form-control"
                    value={form[`category_${activeLang}`]}
                    onChange={(e) =>
                      setForm({ ...form, [`category_${activeLang}`]: e.target.value })
                    }
                    placeholder="e.g. Institution News"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Title ({activeLang.toUpperCase()}){' '}
                    {activeLang === 'en' && <span className="text-danger">*</span>}
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    value={form[`title_${activeLang}`]}
                    onChange={(e) =>
                      setForm({ ...form, [`title_${activeLang}`]: e.target.value })
                    }
                    required={activeLang === 'en'}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Short Summary ({activeLang.toUpperCase()})</label>
                  <textarea
                    rows="2"
                    className="form-control"
                    value={form[`summary_${activeLang}`]}
                    onChange={(e) =>
                      setForm({ ...form, [`summary_${activeLang}`]: e.target.value })
                    }
                  ></textarea>
                </div>

                <div className="mb-3">
                  <label className="form-label">Full Article ({activeLang.toUpperCase()})</label>
                  <textarea
                    rows="5"
                    className="form-control"
                    value={form[`content_${activeLang}`]}
                    onChange={(e) =>
                      setForm({ ...form, [`content_${activeLang}`]: e.target.value })
                    }
                    placeholder="Write paragraphs separated by blank lines..."
                  ></textarea>
                </div>

                <button type="submit" disabled={busy} className="btn btn-primary w-100 py-2">
                  {busy ? 'Publishing...' : 'Publish News Post'}
                </button>
              </form>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="card shadow-sm border-0 p-4">
              <h4 className="text-primary mb-3">Published Posts ({posts.length})</h4>
              {posts.length === 0 ? (
                <p className="text-muted">No posts found.</p>
              ) : (
                <div className="d-flex flex-column gap-3">
                  {posts.map((post) => (
                    <div
                      key={post.id}
                      className="d-flex align-items-center justify-content-between border rounded p-2 gap-2"
                    >
                      <div className="d-flex align-items-center gap-2">
                        <img
                          src={post.image}
                          alt={post.title?.en || ''}
                          style={{ width: '56px', height: '56px', objectFit: 'cover' }}
                          className="rounded"
                        />
                        <div>
                          <div className="fw-bold small">{post.title?.en}</div>
                          <div className="text-muted" style={{ fontSize: '0.78rem' }}>
                            {post.date}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm"
                        disabled={busy}
                        onClick={() => handleDelete(post.id)}
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
