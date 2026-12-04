import { useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar({ onOpenCalculator }) {
  const { lang, setLang, t, languages } = useLanguage();
  const collapseRef = useRef(null);
  const currentLangLabel = languages.find((l) => l.code === lang)?.label || 'English';

  const closeMobileMenu = () => {
    const el = collapseRef.current;
    if (!el) return;
    if (el.classList.contains('show')) {
      const bsCollapse = window.bootstrap?.Collapse?.getInstance(el);
      if (bsCollapse) {
        bsCollapse.hide();
      } else {
        el.classList.remove('show');
      }
    }
  };

  return (
    <div className="container-fluid nav-bar px-0 px-lg-1 py-lg-0">
      <div className="container" style={{ justifyContent: 'space-evenly' }}>
        <nav style={{ padding: '0px' }} className="navbar navbar-expand-lg navbar-light">
          <Link to="/" className="d-flex align-items-center" onClick={closeMobileMenu}>
            <img className="logo" src="/img/logotrasparent.png" loading="lazy" alt="Logo" />
            <h4 className="text-primary text-uppercase fw-bold px-lg-1 py-lg-1 mb-0 text-center ms-2">
              {t.brandLine1} <br />
              {t.brandLine2}
            </h4>
          </Link>

          <button
            style={{ padding: '1px', border: 'none' }}
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarCollapse"
          >
            <span className="fa fa-bars"></span>
          </button>

          <div ref={collapseRef} className="collapse navbar-collapse ms-auto" id="navbarCollapse">
            <div className="navbar-nav ms-auto align-items-lg-center">
              <NavLink to="/" end className="nav-item nav-link" onClick={closeMobileMenu}>
                {t.nav.home}
              </NavLink>
              <NavLink to="/about" className="nav-item nav-link" onClick={closeMobileMenu}>
                {t.nav.about}
              </NavLink>
              <div className="nav-item dropdown">
                <a
                  href="#"
                  className="nav-link dropdown-toggle"
                  data-bs-toggle="dropdown"
                  onClick={(e) => e.preventDefault()}
                >
                  {t.nav.products}
                </a>
                <div className="dropdown-menu">
                  <Link to="/products" className="dropdown-item fw-semibold" onClick={closeMobileMenu}>
                    {t.nav.products}
                  </Link>
                  <div className="dropdown-divider"></div>
                  <Link to="/saving" className="dropdown-item" onClick={closeMobileMenu}>
                    {t.nav.saving}
                  </Link>
                  <Link to="/loan" className="dropdown-item" onClick={closeMobileMenu}>
                    {t.nav.loan}
                  </Link>
                  <Link to="/islamic" className="dropdown-item" onClick={closeMobileMenu}>
                    {t.nav.islamic}
                  </Link>
                </div>
              </div>
              <NavLink to="/news" className="nav-item nav-link" onClick={closeMobileMenu}>
                {t.nav.news}
              </NavLink>
              <NavLink to="/contact" className="nav-item nav-link" onClick={closeMobileMenu}>
                {t.nav.contact}
              </NavLink>
              <button
                id="open-modal"
                type="button"
                className="ms-lg-2 my-2 my-lg-0"
                onClick={() => {
                  closeMobileMenu();
                  onOpenCalculator();
                }}
              >
                <i className="fas fa-calculator me-2"></i>
                {t.nav.calculator}
              </button>

              <div className="dropdown ms-lg-3 my-2 my-lg-0">
                <a
                  href="#"
                  className="dropdown-toggle text-dark text-decoration-none lang-pill"
                  data-bs-toggle="dropdown"
                  onClick={(e) => e.preventDefault()}
                >
                  <i className="fas fa-globe text-primary me-2"></i>
                  <small>
                    <span id="selected-lang">{currentLangLabel}</span>
                  </small>
                </a>
                <div className="dropdown-menu rounded">
                  {languages.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      className={`dropdown-item ${lang === item.code ? 'active' : ''}`}
                      onClick={() => {
                        setLang(item.code);
                        closeMobileMenu();
                      }}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}
