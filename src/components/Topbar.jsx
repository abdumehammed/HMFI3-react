export default function Topbar() {
  return (
    <div className="container-fluid topbar px-0 px-lg-4 bg-light py-2 d-none d-lg-block">
      <div className="container">
        <div className="row gx-0 align-items-center">
          <div className="col-lg-8 text-center text-lg-start mb-lg-0">
            <div className="d-flex flex-wrap align-items-center">
              <div className="border-end border-primary pe-3">
                <a
                  href="mailto:ContactCenter@Hararmfi.com"
                  className="text-muted small"
                >
                  <i className="fas fa-envelope text-primary me-2"></i>
                  ContactCenter@Hararmfi.com
                </a>
              </div>
              <div className="border-end border-primary px-3">
                <a href="tel:0256663745" className="text-muted small">
                  <i className="fas fa-phone-alt text-primary me-2"></i>
                  025 6663745 , 025 666 4078
                </a>
              </div>
              <div className="ps-3">
                <a href="tel:8214" className="text-muted small d-inline-flex align-items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 512 512"
                    width="14"
                    height="14"
                    fill="currentColor"
                    className="text-primary me-2"
                    aria-hidden="true"
                  >
                    <path d="M192 208c0-17.67-14.33-32-32-32h-16c-35.35 0-64 28.65-64 64v48c0 35.35 28.65 64 64 64h16c17.67 0 32-14.33 32-32V208zm176 144c35.35 0 64-28.65 64-64v-48c0-35.35-28.65-64-64-64h-16c-17.67 0-32 14.33-32 32v112c0 17.67 14.33 32 32 32h16zM256 0C113.18 0 4.58 118.83 0 256v16c0 8.84 7.16 16 16 16h16c8.84 0 16-7.16 16-16v-16c0-114.69 93.31-208 208-208s208 93.31 208 208h-.12c.08 2.43.12 165.72.12 165.72 0 23.35-18.93 42.28-42.28 42.28H320c0-26.51-21.49-48-48-48h-32c-26.51 0-48 21.49-48 48s21.49 48 48 48h181.72c49.86 0 90.28-40.42 90.28-90.28V256C507.42 118.83 398.82 0 256 0z"></path>
                  </svg>
                  8214
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-4 text-center text-lg-end">
            <div className="d-flex justify-content-end align-items-center">
              <div className="d-flex border-end border-primary pe-3 me-3">
                <a
                  className="btn p-0 text-primary me-3"
                  href="https://www.facebook.com/people/Harar-MicroFinance-Institution/61565622741044/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                >
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a
                  className="btn p-0 text-primary me-3"
                  href="https://x.com/hararmfi/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="X (Twitter)"
                >
                  <i className="fab fa-twitter"></i>
                </a>
                <a
                  className="btn p-0 text-primary me-0"
                  href="https://www.linkedin.com/in/harar-microfinance-institution-s-c-420141329/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
              <a
                href="https://hararmfi.com:2096/"
                target="_blank"
                rel="noreferrer"
                className="text-muted small d-inline-flex align-items-center"
                title="Webmail"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="currentColor"
                  className="text-primary me-1"
                  aria-hidden="true"
                >
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
                Login
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}