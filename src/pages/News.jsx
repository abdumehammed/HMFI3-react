import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { newsPosts as fallbackPosts } from '../data/news';

export default function News() {
  const { lang, t } = useLanguage();
  const [posts, setPosts] = useState(fallbackPosts);

  useEffect(() => {
    fetch('/api/news.php')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.posts) && data.posts.length > 0) {
          setPosts(data.posts);
        }
      })
      .catch(() => {
        // Fallback to static news.js when PHP backend is not running
      });
  }, []);

  const pick = (obj) => (obj ? obj[lang] || obj.en : '');

  return (
    <>
      <div className="container-fluid bg-dark">
        <div className="container text-center py-3" style={{ maxWidth: '900px' }}>
          <h4 className="text-white display-6">{t.news.pageTitle}</h4>
          <p className="text-light mb-0">{t.news.subtitle}</p>
        </div>
      </div>

      <div className="container py-5">
        <div className="row g-4">
          {posts.map((post) => (
            <div key={post.id} className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm border-0">
                <Link to={`/news/${post.id}`}>
                  <img
                    src={post.image}
                    alt={pick(post.title)}
                    loading="lazy"
                    className="card-img-top"
                    style={{ height: '220px', objectFit: 'cover' }}
                  />
                </Link>
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="badge bg-primary">{pick(post.category)}</span>
                    <small className="text-muted">
                      <i className="far fa-calendar-alt me-1"></i>
                      {post.date}
                    </small>
                  </div>
                  <h5 className="card-title">
                    <Link to={`/news/${post.id}`} className="text-dark text-decoration-none">
                      {pick(post.title)}
                    </Link>
                  </h5>
                  <p className="card-text text-muted text-justify flex-grow-1">
                    {pick(post.summary)}
                  </p>
                  <Link
                    to={`/news/${post.id}`}
                    className="btn btn-primary rounded-pill py-2 px-4 align-self-start mt-2"
                  >
                    {t.home.readMore}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
