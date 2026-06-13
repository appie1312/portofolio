import { Link, NavLink } from "react-router-dom";
import "../styles/pokemon.scss";

export default function PokemonNav() {
    return (
        <nav className="navbar navbar-expand-md pokemon-simple-nav">
            <div className="container">
                <Link to="/projecten/pokemon" className="navbar-brand fw-bold">
                    Pokémon Teams
                </Link>

                <div className="d-flex flex-wrap align-items-center gap-2">
                    <NavLink to="/projecten/pokemon" end className="btn btn-sm btn-outline-dark">Home</NavLink>
                    <NavLink to="/projecten/list" className="btn btn-sm btn-outline-dark">Pokémon</NavLink>
                    <NavLink to="/projecten/teams" className="btn btn-sm btn-outline-dark">Teams</NavLink>
                    <Link to="/projecten" className="btn btn-sm btn-secondary">Terug</Link>
                </div>
            </div>
        </nav>
    );
}
