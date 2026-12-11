import AnimatedCount from "@/app/_components/animated-count";

export default function Stats() {
  return (
    <section className="stats-band" aria-label="Chiffres clés">
      <div className="wrap">
        <div className="stats-row stagger">
          <div className="stat-cell">
            <div className="stat-val">
              <AnimatedCount target={25} />
            </div>
            <div className="stat-lbl">Ans d&apos;expérience</div>
          </div>
          <div className="stat-cell">
            <div className="stat-val">
              <AnimatedCount target={450} />
              <span className="u">+</span>
            </div>
            <div className="stat-lbl">Chantiers réalisés</div>
          </div>
          <div className="stat-cell">
            <div className="stat-val">
              <AnimatedCount target={2} />
              <span className="u">h</span>
            </div>
            <div className="stat-lbl">Délai d&apos;intervention</div>
          </div>
          <div className="stat-cell">
            <div className="stat-val">
              4.9<span className="u">★</span>
            </div>
            <div className="stat-lbl">Note Google Maps</div>
          </div>
        </div>
      </div>
    </section>
  );
}
