export default function Topbar() {
  return (
    <div className="container-fluid topbar px-0 px-lg-4 bg-light py-2 d-none d-lg-block">
      <div className="container">
        <div className="row gx-0 align-items-center">
          <div className="col-lg-8 text-center text-lg-start mb-lg-0">
            <div className="d-flex flex-wrap">
              <div className="border-end border-primary pe-3">
                <a
                  href="mailto:ContactCenter@Hararmfi.com"
                  className="text-muted small"
                >
                  <i className="fas fa-envelope text-primary me-2"></i>
                  ContactCenter@Hararmfi.com
                </a>
              </div>
              <div className="ps-3">
                <a href="tel:0256663745" className="text-muted small">
                  <i className="fas fa-phone-alt text-primary me-2"></i>
                  025 6663745 , 025 666 4078
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-4 text-center text-lg-end">
            <div className="d-flex justify-content-end">
              <div className="d-flex border-end border-primary pe-3">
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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
