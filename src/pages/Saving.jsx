import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import savingsData from '../data/savings.json';

const SAVING_ICONS = [
  'fas fa-hand-holding-usd',
  'fas fa-calendar-check',
  'fas fa-shield-alt',
  'fas fa-university',
];

const SAVING_IMAGES = [
  '/img/harar-contact.jpg',
  '/img/harar-market.jpg',
  '/img/carousel/slide-1.jpg',
  '/img/products/institutional-saving.jpg',
];

export default function Saving() {
  const { lang, t } = useLanguage();
  const items = savingsData[lang] || savingsData.en;
  const [activeIdx, setActiveIdx] = useState(0);

  const current = items[activeIdx] || items[0];

  return (
    <>
      <div className="container-fluid page-hero text-white">
        <div className="container text-center" style={{ maxWidth: '900px' }}>
          <span className="badge bg-primary mb-2 px-3 py-2">{t.nav.products}</span>
          <h1 className="text-white display-5 fw-bold mb-0">{t.nav.saving}</h1>
        </div>
      </div>

      <div className="container my-5">
        {/* Horizontal Pill Tabs - easy to tap on both Mobile & Desktop */}
        <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`btn rounded-pill px-4 py-2 d-inline-flex align-items-center gap-2 ${
                idx === activeIdx ? 'btn-primary shadow-sm' : 'btn-light border'
              }`}
              onClick={() => setActiveIdx(idx)}
            >
              <i className={SAVING_ICONS[idx % SAVING_ICONS.length]}></i>
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {/* Selected Saving Product Card */}
        <div className="card border-0 shadow-sm p-4 p-md-5 mb-5">
          <div className="row g-4 align-items-center mb-4">
            <div className="col-md-5">
              <img
                src={SAVING_IMAGES[activeIdx % SAVING_IMAGES.length]}
                alt={current?.label || ''}
                loading="lazy"
                className="img-fluid rounded w-100"
                style={{ height: '240px', objectFit: 'cover' }}
              />
            </div>
            <div className="col-md-7">
              <span className="badge bg-primary mb-2">{t.nav.saving}</span>
              <h2 className="text-primary fw-bold mb-3">{current?.label}</h2>
              <p className="text-muted mb-3">
                8% p.a. competitive interest rate across Harar MFI savings products.
              </p>
              <Link to="/contact" className="btn btn-primary rounded-pill px-4">
                {t.nav.contact}
              </Link>
            </div>
          </div>

          <div
            className="saving-article text-justify"
            dangerouslySetInnerHTML={{ __html: current?.bodyHtml || '' }}
          />
        </div>

        {/* At-a-Glance Comparison Table */}
        <div className="card border-0 shadow-sm p-4">
          <h4 className="text-primary fw-bold mb-3">{t.nav.saving} — Quick Overview</h4>
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-dark">
                <tr>
                  <th>Product</th>
                  <th>Who Can Join</th>
                  <th>Withdrawals</th>
                  <th>Interest</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="fw-semibold">{items[0]?.label}</td>
                  <td>Individuals &amp; Group Members</td>
                  <td>Flexible / Anytime</td>
                  <td>8% p.a. (or Interest-Free option)</td>
                </tr>
                <tr>
                  <td className="fw-semibold">{items[1]?.label}</td>
                  <td>Consistent Individual Savers</td>
                  <td>Restricted if loan active</td>
                  <td>8% p.a.</td>
                </tr>
                <tr>
                  <td className="fw-semibold">{items[2]?.label}</td>
                  <td>Loan Borrowers</td>
                  <td>Upon loan completion</td>
                  <td>8% p.a.</td>
                </tr>
                <tr>
                  <td className="fw-semibold">{items[3]?.label}</td>
                  <td>Edirs, Churches, Cooperatives &amp; Associations</td>
                  <td>Flexible</td>
                  <td>8% p.a.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
