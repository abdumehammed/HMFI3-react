import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { newsPosts as fallbackNews } from '../data/news';

export default function Home() {
  const { lang, t } = useLanguage();
  const [slideIdx, setSlideIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [testiIdx, setTestiIdx] = useState(0);
  const [latestNews, setLatestNews] = useState(fallbackNews.slice(0, 3));
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  const slides = t.home.heroSlides;
  const pick = (obj) => (obj ? obj[lang] || obj.en : '');

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    fetch('/api/news.php')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.posts) && data.posts.length > 0) {
          setLatestNews(data.posts.slice(0, 3));
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const visibleCount = isMobile ? 1 : 2;
  const maxTestiIdx = Math.max(0, t.home.testimonials.length - visibleCount);

  useEffect(() => {
    const timer = setInterval(() => {
      setTestiIdx((prev) => (prev >= maxTestiIdx ? 0 : prev + 1));
    }, 4500);
    return () => clearInterval(timer);
  }, [maxTestiIdx]);

  return (
    <>
      {/* Hero Slider */}
      <div className="simple-slider">
        <div className="slides">
          {slides.map((slide, idx) => (
            <div key={idx} className={`hero-slide ${idx === slideIdx ? 'active' : ''}`}>
              <img src={slide.img} alt={slide.title} />
              <div className="hero-overlay">
                <div className="container px-4 px-md-5">
                  <div className="hero-caption">
                    <span className="badge bg-primary mb-3 px-3 py-2">{slide.badge}</span>
                    <h1 className="display-5 fw-bold text-white mb-3">{slide.title}</h1>
                    <p className="lead text-light mb-4">{slide.subtitle}</p>
                    <Link
                      to={slide.ctaLink}
                      className="btn btn-primary rounded-pill py-2 px-4 fw-semibold"
                    >
                      {slide.ctaText} <i className="fas fa-arrow-right ms-2"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <button
          type="button"
          className="prev"
          onClick={() => setSlideIdx((slideIdx - 1 + slides.length) % slides.length)}
        >
          &#10094;
        </button>
        <button
          type="button"
          className="next"
          onClick={() => setSlideIdx((slideIdx + 1) % slides.length)}
        >
          &#10095;
        </button>
        <div className="slider-dots">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Slide ${idx + 1}`}
              className={`slider-dot ${idx === slideIdx ? 'active' : ''}`}
              onClick={() => setSlideIdx(idx)}
            />
          ))}
        </div>
      </div>

      {/* Why Us / Feature Start */}
      <div className="container-fluid feature bg-light py-5">
        <div className="container py-1">
          <div className="text-center mx-auto pb-5">
            <h1 className="text-primary display-6">{t.home.whyUsTitle}</h1>
            <h5 className="display-7 mb-4">{t.home.whyUsSubtitle}</h5>
            <p className="mb-0 text-justify">{t.home.whyUsDesc}</p>
          </div>
          <div className="row g-4">
            {t.home.features.map((feat, idx) => (
              <div key={idx} className="col-md-6 col-lg-6 col-xl-3">
                <div className="feature-item p-4 pt-0 h-100">
                  <div className="feature-icon p-4 mb-4">
                    <i className={feat.icon}></i>
                  </div>
                  {feat.secondIcon && (
                    <div style={{ float: 'right' }} className="feature-icon p-4 mb-4">
                      <i className={feat.secondIcon}></i>
                    </div>
                  )}
                  <h5 className="mb-4">{feat.title}</h5>
                  <p className="mb-4 text-justify">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* About Start */}
      <div className="container-fluid bg-light about pb-5">
        <div className="container pb-1">
          <div className="row g-5">
            <div className="col-xl-6">
              <div className="about-item-content bg-white rounded p-4 h-100">
                <h1 className="text-primary display-6">{t.home.aboutTitle}</h1>
                {t.home.aboutParagraphs.map((p, idx) => (
                  <p key={idx} className="text-justify">
                    {p}
                  </p>
                ))}
                <Link className="btn btn-primary rounded-pill py-3 px-5" to="/about">
                  {t.home.moreInfo}
                </Link>
              </div>
            </div>
            <div className="col-xl-6">
              <div className="bg-white rounded p-4">
                <div className="row g-4 justify-content-center">
                  <div className="col-12">
                    <div className="rounded bg-light">
                      <img
                        src="/data1/images/hmfi_cover_page.webp"
                        loading="lazy"
                        className="img-fluid rounded w-100"
                        alt="HMFI"
                      />
                    </div>
                  </div>
                  {t.home.stats.map((stat, idx) => (
                    <div key={idx} className="col-sm-6">
                      <div className="counter-item bg-light rounded p-3 h-100">
                        <div className="counter-counting">
                          <span className="text-primary fs-2 fw-bold">{stat.value}</span>
                          {stat.suffix && (
                            <span className="h2 fw-bold text-primary ms-1">{stat.suffix}</span>
                          )}
                        </div>
                        <h4 className="mb-0 text-dark">{stat.label}</h4>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Products & Services Start */}
      <div className="container-fluid service py-5">
        <div className="container py-3">
          <div className="text-center mx-auto pb-4" style={{ maxWidth: '800px' }}>
            <h5 className="text-primary display-6">{t.home.servicesTitle}</h5>
          </div>
          <div className="row g-4 justify-content-center">
            {t.home.services.map((svc, idx) => (
              <div key={idx} className="col-md-6 col-lg-6 col-xl-4">
                <div className="service-item h-100">
                  <div className="service-img">
                    <img
                      src={svc.img}
                      loading="lazy"
                      className="img-fluid rounded-top w-100"
                      alt={svc.title}
                    />
                  </div>
                  <div className="service-content p-4">
                    <div className="service-content-inner">
                      <Link to={svc.to} className="d-inline-block h4 mb-4">
                        {svc.title}
                      </Link>
                      <p className="text-justify mb-4">{svc.desc}</p>
                      <Link className="btn btn-primary rounded-pill py-2 px-4" to={svc.to}>
                        {t.home.readMore}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQs Start */}
      <div className="container-fluid faq-section bg-light py-5">
        <div className="container py-1">
          <div className="row g-5 align-items-center">
            <div className="col-xl-12">
              <div className="h-100">
                <div className="mb-3">
                  <h1 id="faq" className="text-primary display-6">
                    {t.home.faqTitle}
                  </h1>
                </div>
                <div className="accordion" id="faqAccordion">
                  {t.home.faqs.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={idx} className="accordion-item">
                        <h2 className="accordion-header">
                          <button
                            className={`accordion-button ${isOpen ? '' : 'collapsed'}`}
                            type="button"
                            onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          >
                            {faq.q}
                          </button>
                        </h2>
                        <div className={`accordion-collapse collapse ${isOpen ? 'show' : ''}`}>
                          <div className="accordion-body rounded">
                            {faq.list && (
                              <ul>
                                {faq.list.map((li, i) => (
                                  <li key={i}>{li}</li>
                                ))}
                              </ul>
                            )}
                            {faq.orderedList && (
                              <ol>
                                {faq.orderedList.map((li, i) => (
                                  <li key={i}>{li}</li>
                                ))}
                              </ol>
                            )}
                            {faq.text && <p className="mb-0">{faq.text}</p>}
                            {faq.contact && (
                              <div>
                                <p className="mb-1 fw-bold">{faq.contact.phoneLabel}</p>
                                <p className="text-muted small">
                                  <i className="fas fa-phone-alt text-primary me-2"></i>
                                  025 6663745 , 025 666 4078
                                </p>
                                <p className="mb-1 fw-bold">{faq.contact.emailLabel}</p>
                                <p className="text-muted small">
                                  <i className="fas fa-envelope text-primary me-2"></i>
                                  ContactCenter@Hararmfi.com
                                </p>
                                <p className="mb-1 fw-bold">{faq.contact.socialLabel}</p>
                                <a
                                  className="btn p-0 text-primary me-3"
                                  href="https://www.facebook.com/people/Harar-MicroFinance-Institution/61565622741044/"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  <i className="fab fa-facebook-f"></i>
                                </a>
                                <a
                                  className="btn p-0 text-primary me-3"
                                  href="https://x.com/hararmfi/"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  <i className="fab fa-twitter"></i>
                                </a>
                                <a
                                  className="btn p-0 text-primary me-0"
                                  href="https://www.linkedin.com/in/harar-microfinance-institution-s-c-420141329/"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  <i className="fab fa-linkedin-in"></i>
                                </a>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials Start */}
      <div className="container-fluid testimonial py-5">
        <div className="container pb-5">
          <div className="text-center mx-auto pb-5" style={{ maxWidth: '800px' }}>
            <h1 className="display-6 text-primary mb-4">{t.home.testimonialTitle}</h1>
            <p className="mb-0">{t.home.testimonialSubtitle}</p>
          </div>
          <div className="position-relative">
            <div className="d-flex justify-content-end gap-2 mb-3">
              <button
                type="button"
                className="btn btn-primary btn-sm rounded-pill px-3"
                aria-label="Previous testimonial"
                onClick={() => setTestiIdx((prev) => (prev <= 0 ? maxTestiIdx : prev - 1))}
              >
                <i className="fas fa-arrow-left"></i>
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm rounded-pill px-3"
                aria-label="Next testimonial"
                onClick={() => setTestiIdx((prev) => (prev >= maxTestiIdx ? 0 : prev + 1))}
              >
                <i className="fas fa-arrow-right"></i>
              </button>
            </div>
            <div className="testimonial-viewport">
              <div
                className="testimonial-track"
                style={{
                  transform: `translateX(-${testiIdx * (100 / visibleCount)}%)`,
                }}
              >
                {t.home.testimonials.map((item, idx) => (
                  <div
                    key={idx}
                    className="testimonial-slide"
                    style={{ flex: `0 0 ${100 / visibleCount}%` }}
                  >
                    <div className="testimonial-item bg-light rounded h-100">
                      <div className="row g-0 flex-column flex-md-row h-100">
                        <div className="col-12 col-md-4">
                          <img
                            src={[
                              '/img/harar-market.jpg',
                              '/img/products/youth-group.jpg',
                              '/img/products/women-wedp.jpg',
                              '/img/products/micro-leasing.jpg',
                              '/img/team-harar.jpg',
                              '/img/harar-contact.jpg',
                            ][idx % 6]}
                            loading="lazy"
                            className="img-fluid w-100 h-100 rounded"
                            style={{ objectFit: 'cover' }}
                            alt={item.name}
                          />
                        </div>
                        <div className="col-12 col-md-8">
                          <div className="d-flex flex-column my-auto text-start p-3 p-md-4">
                            <h4 className="text-dark mb-1">{item.name}</h4>
                            <p className="mb-2 text-primary">{item.role}</p>
                            <p className="mb-0">{item.quote}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Latest News Preview */}
      <div className="container-fluid bg-light py-5">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
            <h2 className="display-6 text-primary mb-0">{t.home.latestNewsTitle}</h2>
            <Link to="/news" className="btn btn-outline-primary rounded-pill px-4">
              {t.home.viewAllNews} <i className="fas fa-arrow-right ms-2"></i>
            </Link>
          </div>
          <div className="row g-4">
            {latestNews.map((post) => (
              <div key={post.id} className="col-md-6 col-lg-4">
                <div className="card h-100 shadow-sm border-0">
                  <Link to={`/news/${post.id}`}>
                    <img
                      src={post.image}
                      alt={pick(post.title)}
                      loading="lazy"
                      className="card-img-top"
                      style={{ height: '200px', objectFit: 'cover' }}
                    />
                  </Link>
                  <div className="card-body d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="badge bg-primary">{pick(post.category)}</span>
                      <small className="text-muted">{post.date}</small>
                    </div>
                    <h5 className="card-title">
                      <Link to={`/news/${post.id}`} className="text-dark text-decoration-none">
                        {pick(post.title)}
                      </Link>
                    </h5>
                    <p className="card-text text-muted small flex-grow-1">{pick(post.summary)}</p>
                    <Link
                      to={`/news/${post.id}`}
                      className="text-primary fw-semibold text-decoration-none mt-2"
                    >
                      {t.home.readMore} &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Banner */}
      <div className="container py-5">
        <div className="cta-banner text-white p-4 p-md-5 shadow-sm">
          <div className="row align-items-center g-4">
            <div className="col-lg-8">
              <h2 className="text-white mb-2">{t.home.ctaBanner.title}</h2>
              <p className="text-light mb-0">{t.home.ctaBanner.subtitle}</p>
            </div>
            <div className="col-lg-4 text-lg-end d-flex flex-wrap gap-2 justify-content-lg-end">
              <Link to="/loan" className="btn btn-primary rounded-pill px-4 py-2">
                {t.home.ctaBanner.primaryBtn}
              </Link>
              <Link to="/contact" className="btn btn-outline-light rounded-pill px-4 py-2">
                {t.home.ctaBanner.secondaryBtn}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
