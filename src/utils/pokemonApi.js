const pokemonApiUrl = "https://pokeapi.co/api/v2/pokemon";

async function requestPokemon(url, signal) {
    const response = await fetch(url, { signal });

    if (!response.ok) {
        throw new Error(response.status === 404 ? "Pokémon niet gevonden." : "De PokéAPI is tijdelijk niet bereikbaar.");
    }

    return response.json();
}

export function fetchPokemonList(signal) {
    return requestPokemon(`${pokemonApiUrl}?limit=20`, signal);
}

export function fetchPokemon(name, signal) {
    return requestPokemon(`${pokemonApiUrl}/${encodeURIComponent(name)}`, signal);
}
