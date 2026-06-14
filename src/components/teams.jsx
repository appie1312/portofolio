import { useEffect, useState } from "react";
import PokemonNav from "./PokemonNav";
import { fetchPokemonList } from "../utils/pokemonApi.js";
import { createTeam as addTeam, loadTeams, saveTeams } from "../utils/teams.js";

function List() {
  const [pokemons, setPokemons] = useState([]);
  const [teams, setTeams] = useState(loadTeams);
  const [currentTeamId, setCurrentTeamId] = useState(null);
  const [newTeamName, setNewTeamName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;
    fetchPokemonList(controller.signal)
      .then(data => {
        if (isActive) setPokemons(data.results);
      })
      .catch(error => {
        if (isActive && error.name !== "AbortError") setError(error.message);
      });
    return () => {
      isActive = false;
      controller.abort();
    };
  }, []);

  useEffect(() => {
    saveTeams(teams);
  }, [teams]);

  const currentTeam = teams.find(team => team.id === currentTeamId) || null;

  const createTeam = (event) => {
    event.preventDefault();
    const name = newTeamName.trim();
    if (!name) return;
    const updatedTeams = addTeam(teams, name);
    setTeams(updatedTeams);
    setCurrentTeamId(updatedTeams.at(-1).id);
    setNewTeamName("");
  };

  const deleteTeam = (teamId) => {
    if (!window.confirm("Weet je zeker dat je dit team wilt verwijderen?")) return;
    setTeams(prev => prev.filter(team => team.id !== teamId));
    if (currentTeamId === teamId) setCurrentTeamId(null);
  };

  const addToTeam = (pokemon) => {
    if (!currentTeam || currentTeam.members.length >= 4) return;
    setTeams(prev => prev.map(team => team.id === currentTeamId ? { ...team, members: [...team.members, pokemon] } : team));
  };

  const deleteMember = (memberIndex) => {
    if (currentTeamId === null) return;
    if (!window.confirm("Weet je zeker dat je deze Pokémon uit het team wilt verwijderen?")) return;
    setTeams(prev => prev.map(team => team.id === currentTeamId ? { ...team, members: team.members.filter((_, index) => index !== memberIndex) } : team));
  };

  return (
    <main className="pokemon-simple-page">
      <PokemonNav />
      <section className="container py-5">
        <h1 className="h2 fw-bold mb-2">Team builder</h1>
        <p className="text-secondary mb-4">Maak een team en voeg maximaal vier Pokémon toe.</p>

        <div className="row g-4">
          <div className="col-lg-6">
            <div className="card shadow-sm mb-4">
              <div className="card-body">
                <h2 className="h5">Nieuw team</h2>
                <form className="input-group" onSubmit={createTeam}>
                  <label className="visually-hidden" htmlFor="team-name">Teamnaam</label>
                  <input id="team-name" type="text" className="form-control" placeholder="Teamnaam" maxLength="40" value={newTeamName} onChange={(event) => setNewTeamName(event.target.value)} />
                  <button className="btn btn-primary" type="submit" disabled={!newTeamName.trim()}>Aanmaken</button>
                </form>
              </div>
            </div>

            <div className="card shadow-sm mb-4">
              <div className="card-body">
                <h2 className="h5">Mijn teams</h2>
                <div className="list-group">
                  {teams.length === 0 ? (
                    <div className="list-group-item text-secondary">Nog geen teams aangemaakt.</div>
                  ) : teams.map(team => (
                    <div key={team.id} className="list-group-item d-flex justify-content-between align-items-center gap-2">
                      <button type="button" className={`btn flex-grow-1 text-start${currentTeamId === team.id ? " active" : ""}`} onClick={() => setCurrentTeamId(team.id)} aria-pressed={currentTeamId === team.id}>
                        {team.name} ({team.members.length}/4)
                      </button>
                      <button type="button" className="btn btn-sm btn-danger" onClick={() => deleteTeam(team.id)} aria-label={`Verwijder team ${team.name}`}>Verwijder</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="card shadow-sm">
              <div className="card-body">
                <h2 className="h5">Teamleden {currentTeam && `- ${currentTeam.name}`}</h2>
                <ul className="list-group list-group-flush">
                  {!currentTeam ? (
                    <li className="list-group-item px-0 text-secondary">Selecteer eerst een team.</li>
                  ) : currentTeam.members.length === 0 ? (
                    <li className="list-group-item px-0 text-secondary">Dit team is nog leeg.</li>
                  ) : currentTeam.members.map((pokemon, index) => (
                    <li key={pokemon.name} className="list-group-item px-0 d-flex justify-content-between align-items-center">
                      <span className="text-capitalize">{pokemon.name}</span>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => deleteMember(index)}>Verwijder</button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="card shadow-sm">
              <div className="card-body">
                <h2 className="h5 mb-3">Beschikbare Pokémon</h2>
                {error && <p className="alert alert-danger" role="alert">{error}</p>}
                <div className="list-group pokemon-simple-picker">
                  {pokemons.map(pokemon => {
                    const alreadyInTeam = currentTeam ? currentTeam.members.some(member => member.name === pokemon.name) : false;
                    const canBeAdded = currentTeam && currentTeam.members.length < 4 && !alreadyInTeam;
                    return (
                      <button key={pokemon.name} type="button" className="list-group-item list-group-item-action d-flex justify-content-between align-items-center" disabled={!canBeAdded} onClick={() => { if (canBeAdded) addToTeam(pokemon); }}>
                        <span className="text-capitalize">{pokemon.name}</span>
                        {alreadyInTeam ? <span className="badge text-bg-success">In team</span> : <span>+</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default List;
