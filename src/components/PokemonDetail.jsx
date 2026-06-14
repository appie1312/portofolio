import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import PokemonNav from "./PokemonNav";
import { fetchPokemon } from "../utils/pokemonApi.js";

function PokemonDetail() {
  const { name } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;
    fetchPokemon(name, controller.signal)
      .then(data => {
        if (isActive) setPokemon(data);
      })
      .catch(error => {
        if (isActive && error.name !== "AbortError") setError(error.message);
      });
    return () => {
      isActive = false;
      controller.abort();
    };
  }, [name]);

  if (error) return <main className="pokemon-simple-page"><PokemonNav /><p className="container alert alert-danger my-5" role="alert">{error}</p></main>;
  if (!pokemon) return <p className="text-center py-5" role="status">Pokémon laden...</p>;

  return (
    <main className="pokemon-simple-page">
      <PokemonNav />
      <section className="container py-5">
        <div className="card shadow-sm mx-auto pokemon-detail-simple">
          <div className="row g-0 align-items-center">
            <div className="col-md-5 text-center bg-light p-4">
              {pokemon.sprites.front_default && <img src={pokemon.sprites.front_default} alt={pokemon.name} width="220" height="220" />}
            </div>
            <div className="col-md-7">
              <div className="card-body p-4">
                <span className="badge text-bg-warning mb-2">#{String(pokemon.id).padStart(3, "0")}</span>
                <h1 className="text-capitalize fw-bold">{pokemon.name}</h1>
                <ul className="list-group list-group-flush mt-3">
                  <li className="list-group-item px-0 d-flex justify-content-between"><strong>Lengte</strong><span>{pokemon.height / 10} m</span></li>
                  <li className="list-group-item px-0 d-flex justify-content-between"><strong>Gewicht</strong><span>{pokemon.weight / 10} kg</span></li>
                  <li className="list-group-item px-0 d-flex justify-content-between"><strong>Type</strong><span className="text-capitalize">{pokemon.types.map(type => type.type.name).join(", ")}</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default PokemonDetail;
