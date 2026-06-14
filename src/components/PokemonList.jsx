import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PokemonNav from "./PokemonNav";
import { fetchPokemonList } from "../utils/pokemonApi.js";

function PokemonList() {
  const [pokemons, setPokemons] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;
    fetchPokemonList(controller.signal)
      .then(data => {
        if (isActive) setPokemons(data.results);
      })
      .catch(error => {
        if (isActive && error.name !== "AbortError") setError(error.message);
      })
      .finally(() => {
        if (isActive) setLoading(false);
      });
    return () => {
      isActive = false;
      controller.abort();
    };
  }, []);

  return (
    <main className="pokemon-simple-page">
      <PokemonNav />
      <section className="container py-5">
        <h1 className="h2 fw-bold mb-2">Pokémonlijst</h1>
        <p className="text-secondary mb-4">Klik op een Pokémon om de details te bekijken.</p>

        {loading && <p role="status">Pokémon laden...</p>}
        {error && <p className="alert alert-danger" role="alert">{error} Probeer de pagina opnieuw te laden.</p>}
        <div className="row g-3">
          {pokemons.map(pokemon => (
            <div className="col-sm-6 col-lg-4" key={pokemon.name}>
              <div className="card h-100 shadow-sm pokemon-simple-card">
                <div className="card-body d-flex align-items-center justify-content-between gap-3">
                  <h2 className="h5 text-capitalize mb-0">{pokemon.name}</h2>
                  <Link to={`/projecten/list/${pokemon.name}`} className="btn btn-sm btn-primary">Details</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default PokemonList;
