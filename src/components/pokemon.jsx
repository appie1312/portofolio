import { Link } from "react-router-dom";
import PokemonNav from "./PokemonNav";

function Pokemon() {
    return (
        <main className="pokemon-simple-page">
            <PokemonNav />
            <section className="container py-5">
                <div className="row justify-content-center text-center py-lg-5">
                    <div className="col-lg-8">
                        <span className="badge text-bg-warning mb-3">PokéAPI project</span>
                        <h1 className="display-4 fw-bold mb-3">Maak jouw eigen Pokémon-team</h1>
                        <p className="lead text-secondary mb-4">
                            Bekijk verschillende Pokémon, lees hun gegevens en maak teams met maximaal vier Pokémon.
                        </p>
                        <div className="d-flex flex-wrap justify-content-center gap-2">
                            <Link to="/projecten/list" className="btn btn-primary">Bekijk Pokémon</Link>
                            <Link to="/projecten/teams" className="btn btn-outline-primary">Maak een team</Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default Pokemon;
