export default function AboutPage() {
  return (
    <section>
      <header className="section-head">
        <div className="eyebrow">Documentation</div>
        <h2>About this guide</h2>
      </header>

      <div className="prose">
        <p>
          This is a small <span className="annotation">field guide for Pokémon trainers</span>,
          built as a single-page React application. It pulls live data from the open
          PokéAPI (v2) and presents it in a styling reminiscent of an old paper
          catalog crossed with a handheld scanning device.
        </p>

        <h3>What you can do here</h3>
        <ul>
          <li>Browse a paginated archive of every documented Pokémon (20 per page).</li>
          <li>Filter the current page by name or by type.</li>
          <li>Open any specimen to see its types, base stats, abilities, height, weight and a Pokédex flavor entry.</li>
          <li>Skim a quick reference of all 18 Pokémon types on the <em>Types</em> page.</li>
        </ul>

        <h3>Tech notes</h3>
        <ul>
          <li>Built with <code>Vite</code> + <code>React 18</code>.</li>
          <li>Routing handled by <code>react-router-dom</code> (using <code>createHashRouter</code> so it works on GitHub Pages).</li>
          <li>Data fetched from <code>https://pokeapi.co/api/v2</code>, with a small in-memory cache so revisits feel instant.</li>
          <li>No external UI library — every component is hand-rolled CSS, intentionally papery and a bit retro.</li>
        </ul>

        <h3>Credits</h3>
        <p>
          All Pokémon names, sprites and game data are © Nintendo / Game Freak / The Pokémon Company.
          This project is an unofficial educational exercise and is not affiliated with them.
          Sprite artwork and species data are served by{' '}
          <a
            href="https://pokeapi.co/"
            target="_blank"
            rel="noreferrer"
            style={{ borderBottom: '1px solid currentColor' }}
          >
            PokéAPI
          </a>.
        </p>
      </div>
    </section>
  );
}
