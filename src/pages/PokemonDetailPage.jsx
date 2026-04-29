import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import { fetchPokemon, fetchSpecies, pickFlavorText } from '../utils/api.js';

const STAT_LABELS = {
  hp: 'HP',
  attack: 'Attack',
  defense: 'Defense',
  'special-attack': 'Sp. Atk',
  'special-defense': 'Sp. Def',
  speed: 'Speed',
};

// Highest base stat in standard gen-1 sample (~255 for Blissey HP).
// Using 200 as a friendly normalizer keeps bars readable for ordinary mons.
const STAT_NORMALIZE = 200;

export default function PokemonDetailPage() {
  const { name } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [species, setSpecies] = useState(null);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setStatus('loading');
    setPokemon(null);
    setSpecies(null);

    Promise.all([fetchPokemon(name), fetchSpecies(name).catch(() => null)])
      .then(([p, s]) => {
        if (!active) return;
        setPokemon(p);
        setSpecies(s);
        setStatus('ready');
      })
      .catch((e) => {
        if (!active) return;
        setError(e.message || 'Unknown error');
        setStatus('error');
      });

    return () => {
      active = false;
    };
  }, [name]);

  if (status === 'loading') {
    return (
      <section>
        <Link to="/" className="back-link">← Back to catalog</Link>
        <div className="state">
          <div className="blip">Loading specimen</div>
        </div>
      </section>
    );
  }

  if (status === 'error') {
    return (
      <section>
        <Link to="/" className="back-link">← Back to catalog</Link>
        <div className="state">
          <div className="err">Specimen not found</div>
          <div className="err-sub">{error}</div>
        </div>
      </section>
    );
  }

  const sprite =
    pokemon.sprites?.other?.['official-artwork']?.front_default ||
    pokemon.sprites?.front_default;

  const idStr = String(pokemon.id).padStart(4, '0');
  const flavor = pickFlavorText(species);
  const heightM = (pokemon.height / 10).toFixed(1);
  const weightKg = (pokemon.weight / 10).toFixed(1);

  return (
    <section>
      <Link to="/" className="back-link">← Back to catalog</Link>

      <div className="detail-grid">
        {/* LEFT: Pokédex device */}
        <div className="device" aria-hidden="true">
          <div className="device-top">
            <div className="lens" />
            <div className="indicators">
              <span className="led led-r" />
              <span className="led led-y" />
              <span className="led led-g" />
            </div>
          </div>

          <div className="crt">
            <div className="crt-sprite-wrap">
              {sprite && <img src={sprite} alt="" />}
            </div>
            <div className="crt-readout">
              <div className="readout-label">&gt; entry loaded</div>
              <div className="name">{pokemon.name.replace(/-/g, ' ')}</div>
              <div className="id">№ {idStr} · OK<span className="cursor" /></div>
            </div>
          </div>

          <div className="device-controls">
            <div className="dpad" />
            <div className="label-strip">{pokemon.name.slice(0, 12)}</div>
            <div className="speaker-grill">
              <span /><span /><span /><span />
              <span /><span /><span /><span />
            </div>
          </div>
        </div>

        {/* RIGHT: Detail content */}
        <div className="detail-content">
          <div className="detail-title">
            <div className="num">№ {idStr}</div>
            <h2>{pokemon.name.replace(/-/g, ' ')}</h2>
            <div className="types">
              {pokemon.types.map((t) => (
                <span key={t.type.name} className="type-chip" data-type={t.type.name}>
                  {t.type.name}
                </span>
              ))}
            </div>
          </div>

          {flavor && <p className="flavor">"{flavor}"</p>}

          <div className="panels">
            <div className="panel">
              <h3>Vitals</h3>
              <div className="metric-row">
                <span className="k">Height</span>
                <span className="v">{heightM} m</span>
              </div>
              <div className="metric-row">
                <span className="k">Weight</span>
                <span className="v">{weightKg} kg</span>
              </div>
              <div className="metric-row">
                <span className="k">Base XP</span>
                <span className="v">{pokemon.base_experience ?? '—'}</span>
              </div>
              {species && (
                <div className="metric-row">
                  <span className="k">Habitat</span>
                  <span className="v">{species.habitat?.name || 'unknown'}</span>
                </div>
              )}
            </div>

            <div className="panel">
              <h3>Abilities</h3>
              <div className="abilities">
                {pokemon.abilities.map((a) => (
                  <div key={a.ability.name} className="ability-item">
                    <span>{a.ability.name.replace(/-/g, ' ')}</span>
                    {a.is_hidden && <span className="badge">Hidden</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="panel">
            <h3>Base Stats</h3>
            {pokemon.stats.map((s) => {
              const pct = Math.min(100, (s.base_stat / STAT_NORMALIZE) * 100);
              return (
                <div key={s.stat.name} className="stat-row">
                  <span className="label">
                    {STAT_LABELS[s.stat.name] || s.stat.name}
                  </span>
                  <span className="val">{s.base_stat}</span>
                  <span className="bar">
                    <span className="bar-fill" style={{ width: `${pct}%` }} />
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
