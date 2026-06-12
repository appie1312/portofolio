import { Link, NavLink } from "react-router-dom";

export default function PokemonNav() {
    return (
        <header className="pokemon-header">
            <div className="container pokemon-navbar">
                <Link
                    to="/projecten/pokemon"
                    className="pokemon-brand"
                >
                    <span className="pokemon-brand-ball" aria-hidden="true"></span>
                    <span>TEAMDEX</span>
                </Link>
                <ul className="nav pokemon-nav-links">
                    <li className="nav-item">
                        <NavLink to="/projecten/pokemon" end className="nav-link">Start</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink to="/projecten/list" className="nav-link">Pokédex</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink to="/projecten/teams" className="nav-link">Team builder</NavLink>
                    </li>
                </ul>
                <Link to="/projecten" className="pokemon-exit-link">
                    <i className="bi bi-arrow-left" aria-hidden="true"></i>
                    Portfolio
                </Link>
            </div>
        </header>
    );
}
