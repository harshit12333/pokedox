// Lightweight wrappers around the PokeAPI with in-memory caching so we don't
// re-fetch the same Pokémon when navigating between list and detail pages.

const BASE = 'https://pokeapi.co/api/v2';

const cache = new Map();

async function fetchJSON(url) {
  if (cache.has(url)) return cache.get(url);
  const promise = fetch(url).then((r) => {
    if (!r.ok) throw new Error(`Request failed: ${r.status}`);
    return r.json();
  });
  cache.set(url, promise);
  try {
    return await promise;
  } catch (err) {
    cache.delete(url);
    throw err;
  }
}

/**
 * Fetch a page of Pokémon list items + their full details (so we can show
 * sprites and types on the cards).
 */
export async function fetchPokemonPage({ limit = 20, offset = 0 } = {}) {
  const list = await fetchJSON(`${BASE}/pokemon?limit=${limit}&offset=${offset}`);
  const details = await Promise.all(
    list.results.map((p) => fetchJSON(p.url))
  );
  return {
    count: list.count,
    results: details.map((p) => ({
      id: p.id,
      name: p.name,
      sprite:
        p.sprites?.other?.['official-artwork']?.front_default ||
        p.sprites?.front_default,
      types: p.types.map((t) => t.type.name),
    })),
  };
}

/** Fetch a single Pokémon by name or id. */
export async function fetchPokemon(nameOrId) {
  return fetchJSON(`${BASE}/pokemon/${nameOrId.toLowerCase()}`);
}

/** Fetch the species record for flavor text + Pokédex number. */
export async function fetchSpecies(nameOrId) {
  return fetchJSON(`${BASE}/pokemon-species/${nameOrId.toLowerCase()}`);
}

/** Pull a clean English flavor-text entry from a species record. */
export function pickFlavorText(species) {
  if (!species?.flavor_text_entries) return '';
  const entry = species.flavor_text_entries.find(
    (e) => e.language.name === 'en'
  );
  if (!entry) return '';
  // PokeAPI flavor text contains form-feeds and weird whitespace
  return entry.flavor_text.replace(/\s+/g, ' ').trim();
}

/** All known Pokémon types, used on the Types reference page. */
export const TYPES = [
  'normal', 'fire', 'water', 'electric', 'grass', 'ice',
  'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug',
  'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy',
];
