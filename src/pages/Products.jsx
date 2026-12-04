import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Products() {
  const { t } = useLanguage();

  return (
    <>
      <div className="container-fluid page-hero text-white">
        <div className="container text-center" style={{ maxWidth: '900px' }}>
          <span className="badge bg-primary mb-2 px-3 py-2">{t.brandFull}</span>
          <h1 className="text-white display-5 fw-bold mb-2">{t.nav.products}</h1>
        </div>
      </div>

      <div className="container py-5">
        <div className="row g-4">
          {t.home.services.map((svc, idx) => (
            <div key={idx} className="col-md-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm overflow-hidden">
                <img
                  src={svc.img}
                  alt={svc.title}
                  loading="lazy"
                  className="card-img-top"
                  style={{ height: '230px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column p-4">
                  <h4 className="text-primary fw-bold mb-3">{svc.title}</h4>
                  <p className="text-muted text-justify flex-grow-1 mb-4">{svc.desc}</p>
                  <Link
                    to={svc.to}
                    className="btn btn-primary rounded-pill py-2 px-4 align-self-start"
                  >
                    {t.home.readMore} <i className="fas fa-arrow-right ms-2"></i>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="cta-banner text-white p-4 p-md-5 shadow-sm mt-5">
          <div className="row align-items-center g-4">
            <div className="col-lg-8">
              <h3 className="text-white mb-2">{t.home.ctaBanner.title}</h3>
              <p className="text-light mb-0">{t.home.ctaBanner.subtitle}</p>
            </div>
            <div className="col-lg-4 text-lg-end">
              <Link to="/contact" className="btn btn-primary rounded-pill px-4 py-2">
                {t.nav.contact}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
