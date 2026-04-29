import { TYPES } from '../utils/api.js';

export default function TypesPage() {
  return (
    <section>
      <header className="section-head">
        <div className="eyebrow">Reference Sheet</div>
        <h2>Elemental types</h2>
        <p className="lede">
          Every Pokémon belongs to one or two elemental types. Type is the single
          biggest factor in how a battle plays out — each one has matchups it
          resists, matchups it dreads, and a few that simply do not care.
        </p>
      </header>

      <div className="type-grid">
        {TYPES.map((t) => (
          <div key={t} className="type-tile">
            <div
              className="swatch"
              style={{ background: `var(--t-${t})` }}
            />
            <div className="name">{t}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
