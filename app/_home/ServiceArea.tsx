import Link from "next/link";

export default function ServiceArea() {
  return (
    <>
      <section className="section" aria-labelledby="zones-h">
        <div className="wrap">
          <div className="section-header reveal">
            <div>
              <span className="eyebrow">Zone d&apos;intervention</span>
              <h2 className="h2" id="zones-h">
                Électricien de proximité
                <br />
                <span className="text-blue italic font-normal">en Corrèze &amp; alentours.</span>
              </h2>
            </div>
            <Link href="/contact" className="btn-outline">
              Vérifier ma zone
            </Link>
          </div>
          <div className="cities-grid stagger">
            <Link href="/contact" className="city-card">
              <div className="city-card-header">
                <svg
                  className="icon-pin"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <svg
                  className="icon-arrow"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
              <div className="city-name">Brive</div>
              <div className="city-meta">
                <span>19100</span>
                <span className="city-meta-dot"></span>
                <span>Siège</span>
              </div>
            </Link>
            <Link href="/electricien-malemort" className="city-card">
              <div className="city-card-header">
                <svg
                  className="icon-pin"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <svg
                  className="icon-arrow"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
              <div className="city-name">Malemort</div>
              <div className="city-meta">
                <span>19360</span>
                <span className="city-meta-dot"></span>
                <span>10 min</span>
              </div>
            </Link>
            <Link href="/contact" className="city-card">
              <div className="city-card-header">
                <svg
                  className="icon-pin"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <svg
                  className="icon-arrow"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
              <div className="city-name">Ussac</div>
              <div className="city-meta">
                <span>19270</span>
                <span className="city-meta-dot"></span>
                <span>12 min</span>
              </div>
            </Link>
            <Link href="/contact" className="city-card">
              <div className="city-card-header">
                <svg
                  className="icon-pin"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <svg
                  className="icon-arrow"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
              <div className="city-name">Larche</div>
              <div className="city-meta">
                <span>19600</span>
                <span className="city-meta-dot"></span>
                <span>15 min</span>
              </div>
            </Link>
            <Link href="/contact" className="city-card">
              <div className="city-card-header">
                <svg
                  className="icon-pin"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <svg
                  className="icon-arrow"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
              <div className="city-name">Terrasson</div>
              <div className="city-meta">
                <span>24120</span>
                <span className="city-meta-dot"></span>
                <span>20 min</span>
              </div>
            </Link>
          </div>
        </div>
      </section>
      <hr className="rule" />
    </>
  );
}
