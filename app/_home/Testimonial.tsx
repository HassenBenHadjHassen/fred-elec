export default function Testimonial() {
  return (
    <>
      <section className="section" aria-label="Avis client">
        <div className="wrap reveal">
          <div className="testi-card">
            <span className="testi-quote-icon">“</span>
            <div className="testi-stars">★★★★★</div>
            <blockquote>
              <p className="testi-quote">
                &quot;Un électricien au top ! Fred est intervenu chez nous un dimanche soir en moins
                d&apos;une heure pour un problème de disjoncteur général. Travail rapide, propre et
                prix très correct. Je recommande les yeux fermés.&quot;
              </p>
              <footer className="testi-author">
                — Jean-Marc L., Brive-la-Gaillarde · Avis Google
              </footer>
            </blockquote>
          </div>
        </div>
      </section>
      <hr className="rule" />
    </>
  );
}
