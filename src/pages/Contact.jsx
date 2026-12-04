import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const body = new URLSearchParams(form);
      const res = await fetch('/send.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      setStatus(res.ok ? 'success' : 'error');
      if (res.ok) setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container-fluid contact bg-light py-5">
      <div className="container py-5">
        <div className="text-center mx-auto pb-5" style={{ maxWidth: '800px' }}>
          <h4 className="display-4 text-primary">{t.contact.badge}</h4>
          <h1 className="display-4 mb-4">{t.contact.heading}</h1>
        </div>

        <div className="row g-5">
          <div className="col-xl-6">
            <div className="row g-4 mb-4">
              <div className="col-md-4">
                <div className="contact-add-item">
                  <div className="contact-icon text-primary mb-4">
                    <i className="fas fa-map-marker-alt fa-2x"></i>
                  </div>
                  <div>
                    <h4>{t.contact.addressLabel}</h4>
                    <p className="mb-3">{t.contact.addressValue}</p>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="contact-add-item">
                  <div className="contact-icon text-primary mb-4">
                    <i className="fa fa-phone-alt fa-2x"></i>
                  </div>
                  <div>
                    <h4>{t.contact.phoneLabel}</h4>
                    <p className="mb-0">+251-256-663745</p>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="contact-add-item">
                  <div className="contact-icon text-primary mb-4">
                    <i className="fas fa-envelope fa-2x"></i>
                  </div>
                  <div>
                    <h4>{t.contact.emailLabel}</h4>
                    <p className="mb-0" style={{ wordBreak: 'break-word' }}>
                      ContactCenter@Hararmfi.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-img d-flex justify-content-center">
              <div className="contact-img-inner">
                <img
                  src="/img/harar-contact.jpg"
                  loading="lazy"
                  className="img-fluid w-100 rounded"
                  style={{ maxHeight: '340px', objectFit: 'cover' }}
                  alt="Contact HMFI"
                />
              </div>
            </div>
          </div>

          <div className="col-xl-6">
            <h4 className="text-primary mb-3">{t.contact.formTitle}</h4>
            {status === 'success' && (
              <div className="alert alert-success">{t.contact.successMsg}</div>
            )}
            {status === 'error' && (
              <div className="alert alert-danger">{t.contact.errorMsg}</div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-12">
                  <div className="form-floating">
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      placeholder={t.contact.nameLabel}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                    />
                    <label htmlFor="name">
                      {t.contact.nameLabel} <span style={{ color: 'red' }}>*</span>
                    </label>
                  </div>
                </div>

                <div className="col-12">
                  <div className="form-floating">
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      placeholder={t.contact.emailInputLabel}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                    />
                    <label htmlFor="email">
                      {t.contact.emailInputLabel} <span style={{ color: 'red' }}>*</span>
                    </label>
                  </div>
                </div>

                <div className="col-12">
                  <div className="form-floating">
                    <input
                      type="text"
                      className="form-control"
                      id="subject"
                      placeholder={t.contact.subjectLabel}
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    />
                    <label htmlFor="subject">{t.contact.subjectLabel}</label>
                  </div>
                </div>

                <div className="col-12">
                  <div className="form-floating">
                    <textarea
                      className="form-control"
                      id="message"
                      placeholder={t.contact.messageLabel}
                      style={{ height: '200px' }}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      required
                    ></textarea>
                    <label htmlFor="message">
                      {t.contact.messageLabel} <span style={{ color: 'red' }}>*</span>
                    </label>
                  </div>
                </div>

                <div className="col-12">
                  <button type="submit" disabled={submitting} className="btn btn-primary w-100 py-3">
                    {t.contact.submitBtn}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        <div className="row g-5 mt-3">
          <div className="col-12">
            <div className="rounded">
              <iframe
                title="HMFI Location"
                className="rounded w-100 py-3 px-3"
                style={{ height: '400px' }}
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1968.618406946123!2d42.12451493969717!3d9.312273015806987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1631bdb91ace6319%3A0x1ad25cb41c4e8ac6!2sOriental%20Studio%20harar!5e0!3m2!1sen!2set!4v1725891413837!5m2!1sen!2set"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
