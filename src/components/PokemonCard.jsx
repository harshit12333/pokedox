import { Link } from 'react-router-dom';

export default function PokemonCard({ pokemon, index = 0 }) {
  const idStr = String(pokemon.id).padStart(4, '0');
  return (
    <Link
      to={`/pokemon/${pokemon.name}`}
      className="poke-card"
      style={{ animationDelay: `${Math.min(index * 30, 600)}ms` }}
    >
      <span className="corner">№ {idStr}</span>
      <span className="corner-r">REC</span>
      <div className="sprite-wrap">
        {pokemon.sprite ? (
          <img src={pokemon.sprite} alt={pokemon.name} loading="lazy" />
        ) : (
          <div style={{ fontFamily: 'var(--font-pixel)', color: 'var(--ink-mute)' }}>
            ? ? ?
          </div>
        )}
      </div>
      <div className="name">{pokemon.name.replace(/-/g, ' ')}</div>
      <div className="types">
        {pokemon.types.map((t) => (
          <span key={t} className="type-chip" data-type={t}>
            {t}
          </span>
        ))}
      </div>
    </Link>
  );
}
