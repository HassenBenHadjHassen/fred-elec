export function TopBar() {
  return (
    <div className="top-info-bar">
      <div className="wrap top-info-inner">
        <div className="top-contacts">
          <a href="tel:0685277580" className="top-link">
            <svg className="icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            <span>06 85 27 75 80</span>
          </a>
          <span className="sep">|</span>
          <a href="mailto:contact@fredelec.pro" className="top-link">
            <svg className="icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            <span>contact@fredelec.pro</span>
          </a>
        </div>
        <div className="top-hours">
          <svg className="icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span>Interventions 24h/7j · Dépannages &amp; Chantiers</span>
        </div>
      </div>
    </div>
  );
}
