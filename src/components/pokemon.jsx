import { Link } from "react-router-dom";
import PokemonNav from "./PokemonNav";

function Pokemon() {
    return (
        <main className="pokemon-app pokemon-home">
            <PokemonNav />
            <section className="container pokemon-hero">
                <div className="row align-items-center g-5">
                    <div className="col-lg-7">
                        <p className="pokemon-eyebrow">Pokémon team planner</p>
                        <h1>Ontdek. Kies. Bouw je team.</h1>
                        <p className="pokemon-hero-text">
                            Bekijk Pokémon uit de PokéAPI, ontdek hun eigenschappen en stel een team samen van maximaal vier favorieten.
                        </p>
                        <div className="d-flex flex-wrap gap-3 pokemon-hero-actions">
                            <Link to="/projecten/list" className="btn pokemon-primary-button">
                                Open de Pokédex
                                <i className="bi bi-arrow-right" aria-hidden="true"></i>
                            </Link>
                            <Link to="/projecten/teams" className="btn pokemon-secondary-button">
                                Bouw een team
                            </Link>
                        </div>
                    </div>
                    <div className="col-lg-5">
                        <div className="pokemon-hero-visual" aria-hidden="true">
                            <span className="hero-pokeball"></span>
                            <div className="hero-stat-card stat-card-one">
                                <i className="bi bi-lightning-charge-fill"></i>
                                <span>20 Pokémon</span>
                            </div>
                            <div className="hero-stat-card stat-card-two">
                                <i className="bi bi-people-fill"></i>
                                <span>Teams van 4</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>

    );
}

export default Pokemon;
