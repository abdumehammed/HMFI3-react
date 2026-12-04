import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <>
      <div className="container-fluid footer py-5">
        <div
          className="container py-5 border-start-0 border-end-0"
          style={{ border: '1px solid', borderColor: 'rgba(255, 255, 255, 0.08)' }}
        >
          <div className="row g-5">
            <div className="col-md-6 col-lg-6 col-xl-4">
              <div className="footer-item" style={{ margin: '0 auto' }}>
                <div className="text-center">
                  <img
                    className="logo"
                    loading="lazy"
                    src="/img/logotrasparent.png"
                    style={{ maxWidth: '100px' }}
                    alt="Logo"
                  />
                </div>
                <h4 className="text-primary text-uppercase fw-bold px-lg-1 py-lg-1 mb-0 text-center">
                  <br />
                  {t.brandLine1} <br />
                  {t.brandLine2}
                </h4>
              </div>
            </div>

            <div className="col-md-6 col-lg-6 col-xl-4">
              <div className="text-white container footer-item">
                <h4 className="text-white mb-4">{t.footer.productsHeading}</h4>
                <Link to="/saving">
                  <i className="fas fa-angle-right me-2"></i> {t.nav.saving}
                </Link>
                <Link to="/loan">
                  <i className="fas fa-angle-right me-2"></i> {t.nav.loan}
                </Link>
                <Link to="/islamic">
                  <i className="fas fa-angle-right me-2"></i> {t.nav.islamic}
                </Link>
                <Link to="/news">
                  <i className="fas fa-angle-right me-2"></i> {t.nav.news}
                </Link>
                <Link to="/#faq">
                  <i className="fas fa-angle-right me-2"></i> {t.footer.faqLink}
                </Link>
              </div>
            </div>

            <div className="col-md-6 col-lg-6 col-xl-4">
              <div className="footer-item">
                <div className="container">
                  <h4 className="text-white mb-4">{t.footer.contactHeading}</h4>
                  <div className="d-flex align-items-center mb-2">
                    <i className="fas fa-map-marker-alt text-primary me-3"></i>
                    <p className="text-white mb-0">{t.footer.location}</p>
                  </div>
                  <div className="d-flex align-items-center mb-2">
                    <i className="fas fa-envelope text-primary me-3"></i>
                    <p className="text-white mb-0">ContactCenter@Hararmfi.com</p>
                  </div>
                  <div className="d-flex align-items-center mb-3">
                    <i className="fa fa-phone-alt text-primary me-3"></i>
                    <p className="text-white mb-0">0256663745 , 0256664078</p>
                  </div>
                  <div className="d-flex">
                    <a
                      className="btn btn-primary btn-sm-square rounded-circle me-3"
                      href="https://www.facebook.com/people/Harar-MicroFinance-Institution/61565622741044/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <i className="fab fa-facebook-f text-white"></i>
                    </a>
                    <a
                      className="btn btn-primary btn-sm-square rounded-circle me-3"
                      href="https://x.com/hararmfi/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <i className="fab fa-twitter text-white"></i>
                    </a>
                    <a
                      className="btn btn-primary btn-sm-square rounded-circle me-0"
                      href="https://www.linkedin.com/in/harar-microfinance-institution-s-c-420141329/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <i className="fab fa-linkedin-in text-white"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid copyright py-4">
        <div className="container">
          <div className="row g-4 align-items-center text-center">
            <span className="text-white">{t.footer.copyright}</span>
          </div>
        </div>
      </div>

      <a
        href="#"
        className="btn btn-primary btn-lg-square rounded-circle back-to-top"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      >
        <i className="fa fa-arrow-up"></i>
      </a>
    </>
  );
}
