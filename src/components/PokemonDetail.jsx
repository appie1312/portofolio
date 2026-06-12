import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import PokemonNav from "./PokemonNav";

function PokemonDetail() {
  const { name } = useParams();
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
      const data = await res.json();
      setPokemon(data);
    }
    fetchData();
  }, [name]);

  if (!pokemon) return <div className="pokemon-loading">Pokémon laden...</div>;

  return (
    <main className="pokemon-app">
      <PokemonNav />
      <section className="container pokemon-page-section">
        <div className="pokemon-detail-card">
          <div className="pokemon-detail-visual">
            <span className="detail-number">#{String(pokemon.id).padStart(3, "0")}</span>
            <img src={pokemon.sprites.front_default} alt={pokemon.name} width="220" height="220" />
          </div>
          <div className="pokemon-detail-content">
            <p className="pokemon-eyebrow">Pokémon profiel</p>
            <h1 className="text-capitalize">{pokemon.name}</h1>
            <p className="pokemon-detail-intro">Basisgegevens uit de PokéAPI.</p>
            <dl className="pokemon-stats">
              <div><dt>Lengte</dt><dd>{pokemon.height / 10} m</dd></div>
              <div><dt>Gewicht</dt><dd>{pokemon.weight / 10} kg</dd></div>
              <div><dt>Type</dt><dd className="text-capitalize">{pokemon.types.map(t => t.type.name).join(", ")}</dd></div>
            </dl>
          </div>
        </div>
      </section>
    </main>
  );
}

export default PokemonDetail;
