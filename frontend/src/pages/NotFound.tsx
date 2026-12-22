import { Link } from "react-router-dom";
import "./NotFound.css";

export default function NotFound() {
  return (
    <main className="page not-found">
      <section className="card">
        <p className="code">404</p>
        <h1>This bite’s gone.</h1>
        <p className="muted">
          That page isn’t on the menu anymore. Let’s get you back to something good.
        </p>
        <Link className="home-link" to="/">Back to home →</Link>
      </section>
      <p className="caption muted">Nightbite / Page not found</p>
    </main>
  );
}