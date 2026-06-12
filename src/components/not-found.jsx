import { NavLink } from "react-router-dom";

export default function NotFound() {
    return (
        <main className="not-found-page">
            <div className="container not-found-content">
                <p className="section-label">404</p>
                <h1>Deze pagina bestaat niet.</h1>
                <p>De link is mogelijk veranderd of verkeerd ingevoerd.</p>
                <NavLink to="/" className="btn btn-dark button-custom px-4 py-2">
                    Terug naar home
                </NavLink>
            </div>
        </main>
    );
}
