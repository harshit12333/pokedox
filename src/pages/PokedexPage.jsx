import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import PokemonCard from '../components/PokemonCard.jsx';
import { fetchPokemonPage } from '../utils/api.js';

const PAGE_SIZE = 20;

export default function PokedexPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Math.max(1, Number(searchParams.get('page')) || 1);

  const [data, setData] = useState({ count: 0, results: [] });
  const [status, setStatus] = useState('loading'); // 'loading' | 'ready' | 'error'
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('');

  useEffect(() => {
    let active = true;
    setStatus('loading');
    fetchPokemonPage({
      limit: PAGE_SIZE,
      offset: (page - 1) * PAGE_SIZE,
    })
      .then((d) => {
        if (!active) return;
        setData(d);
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
  }, [page]);

  const totalPages = Math.max(1, Math.ceil(data.count / PAGE_SIZE));

  const filtered = useMemo(() => {
    if (!filter.trim()) return data.results;
    const q = filter.trim().toLowerCase();
    return data.results.filter(
      (p) => p.name.includes(q) || p.types.some((t) => t.includes(q))
    );
  }, [filter, data.results]);

  function go(delta) {
    const next = Math.min(totalPages, Math.max(1, page + delta));
    if (next === page) return;
    setSearchParams({ page: String(next) });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <section>
      <header className="section-head">
        <div className="eyebrow">Specimen Catalog · Page {page} / {totalPages}</div>
        <h2>Field Records</h2>
        <p className="lede">
          A working catalog of every documented species. Browse the archive,
          tap any specimen for detailed analysis, or filter by name and type.
        </p>
      </header>

      <div className="controls-bar">
        <div className="search-box">
          <label htmlFor="filter">Filter</label>
          <input
            id="filter"
            type="search"
            placeholder="name or type (e.g. fire, char)"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>
        <div className="page-info">
          Showing <strong>{filtered.length}</strong> of{' '}
          <strong>{data.count.toLocaleString()}</strong>
        </div>
      </div>

      {status === 'loading' && (
        <div className="state">
          <div className="blip">Scanning</div>
        </div>
      )}

      {status === 'error' && (
        <div className="state">
          <div className="err">Transmission failed</div>
          <div className="err-sub">{error}</div>
        </div>
      )}

      {status === 'ready' && filtered.length === 0 && (
        <div className="state">
          <div className="err">No specimens match this filter on page {page}</div>
          <div className="err-sub">Try clearing the search or paginating further.</div>
        </div>
      )}

      {status === 'ready' && filtered.length > 0 && (
        <div className="poke-grid">
          {filtered.map((p, i) => (
            <PokemonCard key={p.id} pokemon={p} index={i} />
          ))}
        </div>
      )}

      <div className="pagination">
        <button
          type="button"
          className="pg-btn"
          onClick={() => go(-1)}
          disabled={page <= 1 || status !== 'ready'}
        >
          ← Prev
        </button>
        <div className="pg-indicator">
          {String(page).padStart(2, '0')} / {String(totalPages).padStart(2, '0')}
        </div>
        <button
          type="button"
          className="pg-btn"
          onClick={() => go(1)}
          disabled={page >= totalPages || status !== 'ready'}
        >
          Next →
        </button>
      </div>
    </section>
  );
}
