import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import islamicData from '../data/islamic.json';

export default function Islamic() {
  const { lang, t } = useLanguage();
  const html = islamicData[lang] || islamicData.en;

  return (
    <>
      <div className="container-fluid page-hero text-white">
        <div className="container text-center" style={{ maxWidth: '900px' }}>
          <span className="badge bg-primary mb-2 px-3 py-2">{t.nav.products}</span>
          <h1 className="text-white display-5 fw-bold mb-0">{t.nav.islamic}</h1>
        </div>
      </div>

      <div className="container my-5">
        <div className="row g-4">
          <div className="col-lg-9">
            <div className="card border-0 shadow-sm p-4 p-md-5">
              <div
                className="islamic-article text-justify"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            </div>
          </div>

          <div className="col-lg-3">
            <div className="card border-0 shadow-sm p-4 bg-light sticky-top" style={{ top: '90px' }}>
              <h5 className="text-primary fw-bold mb-3">{t.nav.products}</h5>
              <div className="d-flex flex-column gap-2 mb-4">
                <Link to="/saving" className="btn btn-outline-primary rounded-pill text-start">
                  <i className="fas fa-piggy-bank me-2"></i>
                  {t.nav.saving}
                </Link>
                <Link to="/loan" className="btn btn-outline-primary rounded-pill text-start">
                  <i className="fas fa-hand-holding-usd me-2"></i>
                  {t.nav.loan}
                </Link>
                <Link to="/islamic" className="btn btn-primary rounded-pill text-start">
                  <i className="fas fa-moon me-2"></i>
                  {t.nav.islamic}
                </Link>
              </div>
              <Link to="/contact" className="btn btn-dark rounded-pill w-100">
                {t.nav.contact}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
