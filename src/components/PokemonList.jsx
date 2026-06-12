import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PokemonNav from "./PokemonNav";

function PokemonList() {
  const [pokemons, setPokemons] = useState([]);

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
      .then(res => res.json())
      .then(data => {
        setPokemons(data.results);
      });
  }, []);

  return (
    <main className="pokemon-app">
      <PokemonNav />
      <section className="container pokemon-page-section">
        <div className="pokemon-page-heading">
          <p className="pokemon-eyebrow">Pokédex</p>
          <h1>Kies een Pokémon</h1>
          <p>Bekijk de eerste twintig Pokémon en open hun gegevens.</p>
        </div>
        <ul className="pokemon-grid">
          {pokemons.map(p => (
            <li
              key={p.name}
              className="pokemon-list-card"
            >
              <div className="pokemon-list-icon" aria-hidden="true">
                <span></span>
              </div>
              <span className="text-capitalize pokemon-list-name">{p.name}</span>
              <Link to={`/projecten/list/${p.name}`} className="pokemon-detail-link">
                Bekijken
                <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default PokemonList;
