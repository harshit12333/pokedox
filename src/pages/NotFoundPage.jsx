import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section>
      <div className="state">
        <div className="blip">404</div>
        <div className="err" style={{ marginTop: 16 }}>
          This page is off the map
        </div>
        <div className="err-sub" style={{ marginBottom: 24 }}>
          The route you tried doesn't exist in this Pokédex.
        </div>
        <Link to="/" className="back-link">← Return to catalog</Link>
      </div>
    </section>
  );
}
