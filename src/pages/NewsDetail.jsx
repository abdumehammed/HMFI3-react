import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { newsPosts as fallbackPosts } from '../data/news';

export default function NewsDetail() {
  const { id } = useParams();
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
      .catch(() => {});
  }, []);

  const pick = (obj) => (obj ? obj[lang] || obj.en : '');
  const post = posts.find((p) => p.id === id) || posts[0];
  const related = posts.filter((p) => p.id !== post?.id).slice(0, 4);

  if (!post) {
    return (
      <div className="container py-5 text-center">
        <Link to="/news" className="btn btn-primary rounded-pill px-4">
          &larr; {t.news.backToNews}
        </Link>
      </div>
    );
  }

  const paragraphs = post.content?.[lang] || post.content?.en || [];

  return (
    <>
      <div className="container-fluid bg-dark">
        <div className="container text-center py-3" style={{ maxWidth: '900px' }}>
          <h4 className="text-white display-6">{t.news.pageTitle}</h4>
        </div>
      </div>

      <div className="container py-5">
        <div className="mb-4">
          <Link to="/news" className="btn btn-outline-primary rounded-pill px-4">
            <i className="fas fa-arrow-left me-2"></i>
            {t.news.backToNews}
          </Link>
        </div>

        <div className="row g-5">
          <div className="col-lg-8">
            <article className="card border-0 shadow-sm p-4">
              <img
                src={post.image}
                alt={pick(post.title)}
                className="img-fluid rounded w-100 mb-4"
                style={{ maxHeight: '460px', objectFit: 'cover' }}
              />
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="badge bg-primary">{pick(post.category)}</span>
                <small className="text-muted">
                  <i className="far fa-calendar-alt me-1"></i>
                  {post.date}
                </small>
              </div>
              <h1 className="h2 text-primary mb-4">{pick(post.title)}</h1>
              {pick(post.summary) && (
                <p className="lead text-dark mb-4">{pick(post.summary)}</p>
              )}
              {paragraphs.map((para, idx) => (
                <p key={idx} className="text-justify mb-3" style={{ lineHeight: 1.8 }}>
                  {para}
                </p>
              ))}
            </article>
          </div>

          <div className="col-lg-4">
            <div className="card border-0 shadow-sm p-4">
              <h5 className="text-primary mb-3">{t.news.moreNews}</h5>
              {related.length === 0 ? (
                <p className="text-muted small mb-0">{t.news.noMoreNews}</p>
              ) : (
                <div className="d-flex flex-column gap-3">
                  {related.map((item) => (
                    <Link
                      key={item.id}
                      to={`/news/${item.id}`}
                      className="d-flex align-items-center gap-3 text-decoration-none border-bottom pb-3"
                    >
                      <img
                        src={item.image}
                        alt={pick(item.title)}
                        loading="lazy"
                        className="rounded"
                        style={{ width: '72px', height: '72px', objectFit: 'cover', flexShrink: 0 }}
                      />
                      <div>
                        <div className="text-dark fw-semibold small">{pick(item.title)}</div>
                        <small className="text-muted">{item.date}</small>
                      </div>
                    </Link>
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
