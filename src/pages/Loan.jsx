import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import loansData from '../data/loans.json';

const LOAN_CATEGORIES = [
  'agri',     // 0 General Agriculture
  'energy',   // 1 Clean Energy
  'housing',  // 2 Housing
  'personal', // 3 School Fees
  'personal', // 4 Youth
  'business', // 5 MAFL
  'business', // 6 SGBL
  'business', // 7 Business
  'personal', // 8 Emergency
  'personal', // 9 Consumption
  'business', // 10 WEDP
  'personal', // 11 Loan Insurance
  'business', // 12 Micro-Leasing
  'agri',     // 13 Input
  'agri',     // 14 Bull Fattening
  'agri',     // 15 Traction
  'agri',     // 16 Wake-up Early
  'agri',     // 17 Sell Quickly
  'personal', // 18 Easy Communication
  'energy',   // 19 Rain Water Harvest
  'agri',     // 20 Fishing
];

const LOAN_FALLBACK_IMAGES = {
  4: '/img/products/youth-group.jpg',
  5: '/img/asset.jpg',
  6: '/img/products/youth-group.jpg',
  7: '/img/harar-market.jpg',
  8: '/img/harar-contact.jpg',
  9: '/img/products/institutional-saving.jpg',
  10: '/img/products/women-wedp.jpg',
  11: '/img/team-harar.jpg',
  12: '/img/products/micro-leasing.jpg',
  13: '/img/harar-agri.jpg',
  15: '/img/harar-agri.jpg',
  16: '/img/harar-market.jpg',
};

const FILTER_OPTIONS = [
  { key: 'all', label: 'All (21)' },
  { key: 'agri', label: 'Agriculture' },
  { key: 'business', label: 'Business & SME' },
  { key: 'energy', label: 'Clean Energy & Water' },
  { key: 'housing', label: 'Housing' },
  { key: 'personal', label: 'Personal & Youth' },
];

function extractImageAndText(html, idx) {
  const imgMatch = html.match(/src="([^"]+)"/);
  const img = imgMatch ? imgMatch[1] : LOAN_FALLBACK_IMAGES[idx] || '/img/harar-market.jpg';
  const plain = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const excerpt = plain.length > 130 ? plain.slice(0, 130) + '...' : plain;
  return { img, excerpt };
}

export default function Loan() {
  const { lang, t } = useLanguage();
  const items = loansData[lang] || loansData.en;
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [selectedIdx, setSelectedIdx] = useState(null);

  const enriched = useMemo(() => {
    return items.map((item, idx) => {
      const { img, excerpt } = extractImageAndText(item.bodyHtml, idx);
      const cat = LOAN_CATEGORIES[idx] || 'business';
      const catLabel = FILTER_OPTIONS.find((f) => f.key === cat)?.label || 'Loan';
      return { ...item, idx, cat, catLabel, img, excerpt };
    });
  }, [items]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enriched.filter((item) => {
      if (category !== 'all' && item.cat !== category) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q)
      );
    });
  }, [enriched, search, category]);

  const selectedLoan = selectedIdx !== null ? enriched[selectedIdx] : null;

  return (
    <>
      <div className="container-fluid page-hero text-white">
        <div className="container text-center" style={{ maxWidth: '900px' }}>
          <span className="badge bg-primary mb-2 px-3 py-2">{t.nav.products}</span>
          <h1 className="text-white display-5 fw-bold mb-0">{t.nav.loan}</h1>
        </div>
      </div>

      <div className="container my-5">
        {selectedLoan ? (
          <div>
            <button
              type="button"
              className="btn btn-outline-primary rounded-pill px-4 mb-4"
              onClick={() => setSelectedIdx(null)}
            >
              <i className="fas fa-arrow-left me-2"></i>
              All {t.nav.loan}
            </button>

            <div className="card border-0 shadow-sm p-4 p-md-5">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="badge bg-primary">{selectedLoan.catLabel}</span>
                <span className="text-muted small">
                  #{String(selectedLoan.idx + 1).padStart(2, '0')}
                </span>
              </div>
              <h2 className="text-primary fw-bold mb-4">{selectedLoan.title}</h2>
              {!selectedLoan.bodyHtml.includes('<img') && (
                <img
                  src={selectedLoan.img}
                  alt={selectedLoan.title}
                  className="img-fluid rounded w-100 mb-4"
                  style={{ maxHeight: '360px', objectFit: 'cover' }}
                />
              )}
              <div
                className="accordion-body p-0 text-justify"
                style={{ lineHeight: 1.8 }}
                dangerouslySetInnerHTML={{ __html: selectedLoan.bodyHtml }}
              />
              <div className="mt-4 pt-3 border-top d-flex flex-wrap gap-2">
                <Link to="/contact" className="btn btn-primary rounded-pill px-4">
                  {t.nav.contact}
                </Link>
                <button
                  type="button"
                  className="btn btn-outline-secondary rounded-pill px-4"
                  onClick={() => setSelectedIdx(null)}
                >
                  Back
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Search & Category Controls */}
            <div className="card border-0 shadow-sm p-4 mb-4">
              <div className="row g-3 align-items-center mb-3">
                <div className="col-12 position-relative">
                  <i className="fas fa-search loan-search-icon"></i>
                  <input
                    type="search"
                    className="form-control loan-search-box"
                    placeholder="Search loan products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>

              <div className="d-flex flex-wrap gap-2">
                {FILTER_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    className={`btn btn-sm rounded-pill px-3 ${
                      category === opt.key ? 'btn-primary' : 'btn-light border'
                    }`}
                    onClick={() => setCategory(opt.key)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Responsive 3-Column Card Grid */}
            {filtered.length === 0 ? (
              <div className="alert alert-info text-center">
                No loan products matched your search.
              </div>
            ) : (
              <div className="row g-4">
                {filtered.map((item) => (
                  <div key={item.idx} className="col-12 col-md-6 col-lg-4">
                    <div className="card h-100 border-0 shadow-sm overflow-hidden">
                      <img
                        src={item.img}
                        alt={item.title}
                        loading="lazy"
                        className="card-img-top"
                        style={{ height: '190px', objectFit: 'cover', cursor: 'pointer' }}
                        onClick={() => {
                          setSelectedIdx(item.idx);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                      />
                      <div className="card-body d-flex flex-column p-4">
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <span className="badge bg-primary">{item.catLabel}</span>
                          <small className="text-muted">
                            #{String(item.idx + 1).padStart(2, '0')}
                          </small>
                        </div>
                        <h5 className="card-title text-dark fw-bold mb-2">{item.title}</h5>
                        <p className="card-text text-muted small text-justify flex-grow-1 mb-3">
                          {item.excerpt}
                        </p>
                        <button
                          type="button"
                          className="btn btn-outline-primary rounded-pill btn-sm align-self-start px-3"
                          onClick={() => {
                            setSelectedIdx(item.idx);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                        >
                          {t.home.readMore} <i className="fas fa-arrow-right ms-1"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
