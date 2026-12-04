import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const MANAGEMENT_TEAM = [
  { name: 'Mr. Eliyas Yalew', role: 'Chief Executive Officer', group: 'executive' },
];

const DEPARTMENT_HEADS = [
  { name: 'Ms Hiwot Kebede', role: "Credit and Portfolio Dep't", group: 'management' },
  { name: 'Mr. Kidanu Mekonnen', role: "Finance and Investement Dep't", group: 'management' },
  { name: 'Mr. Yacob Habtu', role: 'IT Division', group: 'management' },
  { name: 'Mr. Daniel Semu', role: "Human Capital & admin dep't", group: 'management' },
];

const BOARD_MEMBERS = [
  { name: 'Mr. Muhidin Ahmed', role: 'Chairperson of the BOD', group: 'board' },
  { name: 'Mr. Yusuf Ferege', role: 'Board Secretary', group: 'board' },
  { name: 'Mr. Mohammed Yahya', role: 'Member', group: 'board' },
  { name: 'Mr. Nebil Yusuf', role: 'Member', group: 'board' },
  { name: 'Ms. Remzia A/wehib', role: 'Member', group: 'board' },
  { name: 'Mr. Abdulhakim Abdi', role: 'Member', group: 'board' },
  { name: 'Mr. Ayub Ahmed', role: 'Member', group: 'board' },
  { name: 'Mr. Muktar Sahli', role: 'Member', group: 'board' },
  { name: 'Mr. Nuredin Yeshaq', role: 'Member', group: 'board' },
  { name: 'Mr. Usmael Yusuf', role: 'Member', group: 'board' },
];

export default function About() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('who');
  const [teamFilter, setTeamFilter] = useState('all');

  return (
    <>
      <div className="container-fluid page-hero text-white">
        <div className="container text-center" style={{ maxWidth: '900px' }}>
          <span className="badge bg-primary mb-2 px-3 py-2">{t.brandFull}</span>
          <h1 className="text-white display-5 fw-bold mb-3">{t.about.pageTitle}</h1>
          <div className="tab-buttons mb-0 pb-0">
            <button
              type="button"
              className={`tab-button ${activeTab === 'who' ? 'active' : ''}`}
              onClick={() => setActiveTab('who')}
            >
              <i className="fas fa-building me-2"></i>
              {t.about.tabWho}
            </button>
            <button
              type="button"
              className={`tab-button ${activeTab === 'team' ? 'active' : ''}`}
              onClick={() => setActiveTab('team')}
            >
              <i className="fas fa-users me-2"></i>
              {t.about.tabTeam}
            </button>
          </div>
        </div>
      </div>

      <div className="container py-5">
        {activeTab === 'who' ? (
          <>
            {/* Company Profile + Stats */}
            <div className="row g-4 align-items-stretch mb-5">
              <div className="col-lg-7">
                <div className="card border-0 shadow-sm p-4 h-100">
                  <h3 className="text-primary fw-bold mb-3">{t.about.profileTitle}</h3>
                  {t.home.aboutParagraphs.map((p, idx) => (
                    <p key={idx} className="text-justify" style={{ lineHeight: 1.75 }}>
                      {p}
                    </p>
                  ))}
                  <div className="mt-auto pt-3 d-flex flex-wrap gap-2">
                    <Link to="/loan" className="btn btn-primary rounded-pill px-4">
                      {t.nav.loan}
                    </Link>
                    <Link to="/saving" className="btn btn-outline-primary rounded-pill px-4">
                      {t.nav.saving}
                    </Link>
                  </div>
                </div>
              </div>

              <div className="col-lg-5">
                <div className="card border-0 shadow-sm p-4 h-100">
                  <img
                    src="/data1/images/hmfi_cover_page.webp"
                    loading="lazy"
                    className="img-fluid rounded mb-3"
                    style={{ maxHeight: '200px', objectFit: 'cover' }}
                    alt={t.brandFull}
                  />
                  <div className="row g-3">
                    {t.home.stats.map((stat, idx) => (
                      <div key={idx} className="col-6">
                        <div className="counter-item bg-light rounded p-3 h-100 text-center">
                          <div className="fw-bold text-primary fs-4">
                            {stat.value}
                            {stat.suffix}
                          </div>
                          <small className="text-dark fw-medium">{stat.label}</small>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Mission, Vision, Core Values */}
            <h3 className="text-primary fw-bold text-center mb-4">{t.about.mvvTitle}</h3>
            <div className="row g-4">
              <div className="col-md-6 col-lg-4">
                <div className="feature-item bg-white shadow-sm p-4 h-100">
                  <div className="service-img mb-3">
                    <img
                      src="/img/vision1 copy.png"
                      loading="lazy"
                      className="img-fluid rounded w-100"
                      alt={t.about.visionTitle}
                    />
                  </div>
                  <h4 className="text-primary mb-3">
                    <i className="fas fa-eye me-2"></i>
                    {t.about.visionTitle}
                  </h4>
                  <p className="mb-0 text-justify" style={{ lineHeight: 1.7 }}>
                    {t.about.visionText}
                  </p>
                </div>
              </div>

              <div className="col-md-6 col-lg-4">
                <div className="feature-item bg-white shadow-sm p-4 h-100">
                  <div className="service-img mb-3">
                    <img
                      src="/img/mission1copy.webp"
                      loading="lazy"
                      className="img-fluid rounded w-100"
                      alt={t.about.missionTitle}
                    />
                  </div>
                  <h4 className="text-primary mb-3">
                    <i className="fas fa-bullseye me-2"></i>
                    {t.about.missionTitle}
                  </h4>
                  <p className="mb-0 text-justify" style={{ lineHeight: 1.7 }}>
                    {t.about.missionText}
                  </p>
                </div>
              </div>

              <div className="col-lg-4">
                <div className="feature-item bg-white shadow-sm p-4 h-100">
                  <div className="service-img mb-3">
                    <img
                      src="/img/corevalues1copy.webp"
                      loading="lazy"
                      className="img-fluid rounded w-100"
                      alt={t.about.coreValuesTitle}
                    />
                  </div>
                  <h4 className="text-primary mb-3">
                    <i className="fas fa-gem me-2"></i>
                    {t.about.coreValuesTitle}
                  </h4>
                  <div className="row g-2">
                    {t.about.coreValues.map((val, i) => (
                      <div key={i} className="col-6">
                        <div className="core-value-pill">{val}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="container-fluid team px-0">
            <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
              {[
                { key: 'all', label: 'All' },
                { key: 'executive', label: 'Executive' },
                { key: 'management', label: 'Department Heads' },
                { key: 'board', label: 'Board of Directors' },
              ].map((f) => (
                <button
                  key={f.key}
                  type="button"
                  className={`btn rounded-pill px-4 ${
                    teamFilter === f.key ? 'btn-primary' : 'btn-outline-primary'
                  }`}
                  onClick={() => setTeamFilter(f.key)}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {(teamFilter === 'all' || teamFilter === 'executive') && (
              <>
                <div className="text-center mx-auto pb-4" style={{ maxWidth: '800px' }}>
                  <h2 className="text-primary fw-bold">{t.about.topManagementTitle}</h2>
                </div>
                <div className="row g-4 justify-content-center mb-5">
                  {MANAGEMENT_TEAM.map((m, idx) => (
                    <div key={idx} className="col-md-6 col-lg-4 col-xl-3">
                      <div className="team-item shadow-sm rounded overflow-hidden">
                        <div className="team-img">
                          <img
                            src="/img/team-harar.jpg"
                            loading="lazy"
                            className="img-fluid w-100"
                            alt={m.name}
                          />
                        </div>
                        <div className="team-title p-4 text-center">
                          <h5 className="mb-1">{m.name}</h5>
                          <p className="mb-0 small text-primary">{m.role}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {(teamFilter === 'all' || teamFilter === 'management') && (
              <div className="row g-4 mb-5">
                {DEPARTMENT_HEADS.map((m, idx) => (
                  <div key={idx} className="col-md-6 col-lg-6 col-xl-3">
                    <div className="team-item shadow-sm rounded overflow-hidden h-100">
                      <div className="team-img">
                        <img
                          src="/img/team-harar.jpg"
                          loading="lazy"
                          className="img-fluid w-100"
                          alt={m.name}
                        />
                      </div>
                      <div className="team-title p-4 text-center">
                        <h5 className="mb-1">{m.name}</h5>
                        <p className="mb-0 small text-primary">{m.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {(teamFilter === 'all' || teamFilter === 'board') && (
              <>
                <div className="text-center mx-auto pb-4" style={{ maxWidth: '800px' }}>
                  <h2 className="text-primary fw-bold">{t.about.boardTitle}</h2>
                </div>
                <div className="row g-4">
                  {BOARD_MEMBERS.map((m, idx) => (
                    <div key={idx} className="col-md-6 col-lg-6 col-xl-3">
                      <div className="team-item shadow-sm rounded overflow-hidden h-100">
                        <div className="team-img">
                          <img
                            src="/img/team-harar.jpg"
                            loading="lazy"
                            className="img-fluid w-100"
                            alt={m.name}
                          />
                        </div>
                        <div className="team-title p-4 text-center">
                          <h5 className="mb-1">{m.name}</h5>
                          <p className="mb-0 small text-muted">{m.role}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
}
