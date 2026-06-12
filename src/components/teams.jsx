import React, { useEffect, useState } from "react";
import PokemonNav from "./PokemonNav";

function List() {
  const [pokemons, setPokemons] = useState([]);
  const [teams, setTeams] = useState([]);
  const [currentTeamIndex, setCurrentTeamIndex] = useState(null);
  const [newTeamName, setNewTeamName] = useState("");

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
      .then(response => response.json())
      .then(data => setPokemons(data.results))
      .catch(() => setPokemons([]));
  }, []);

  const currentTeam = currentTeamIndex !== null ? teams[currentTeamIndex] : null;

  // Create a new team
  const createTeam = () => {
    const name = newTeamName.trim();
    if (!name) return;
    setTeams(prevTeams => [...prevTeams, { name, members: [] }]);
    setCurrentTeamIndex(teams.length);
    setNewTeamName("");
  };

  // Delete a team
  const deleteTeam = (index) => {
    if (!window.confirm("Weet je zeker dat je dit team wilt verwijderen?")) return;
    setTeams(prev => prev.filter((_, i) => i !== index));
    setCurrentTeamIndex(prevIndex => {
      if (prevIndex === null) return null;
      if (prevIndex === index) return null;
      if (prevIndex > index) return prevIndex - 1;
      return prevIndex;
    });
  };

  // Add a Pokémon to the current team
  const addToTeam = (pokemon) => {
    if (!currentTeam || currentTeam.members.length >= 4) return;
    setTeams(prev => prev.map((team, i) => i === currentTeamIndex ? { ...team, members: [...team.members, pokemon] } : team));
  };

  // Remove a member from the current team
  const deleteMember = (memberIndex) => {
    if (currentTeamIndex === null) return;
    if (!window.confirm("Weet je zeker dat je deze Pokémon uit het team wilt verwijderen?")) return;
    setTeams(prev => prev.map((team, i) => i === currentTeamIndex ? { ...team, members: team.members.filter((_, mi) => mi !== memberIndex) } : team));
  };

  return (
        <main className="pokemon-app">
      <PokemonNav />
      <section className="container pokemon-page-section">
      <div className="pokemon-page-heading">
          <p className="pokemon-eyebrow">Team builder</p>
          <h1>Stel jouw team samen</h1>
          <p>Maak een team aan en kies maximaal vier Pokémon uit de lijst.</p>
        </div>
        <div className="row g-4 pokemon-team-layout">
          <div className="col-lg-6">
            <div className="pokemon-team-panel">
            <div className="pokemon-team-form">
              <input type="text" className="form-control" placeholder="Naam van je team" value={newTeamName} onChange={(event) => setNewTeamName(event.target.value)} />
              <button className="btn pokemon-create-button" onClick={createTeam} disabled={!newTeamName.trim()}>
                Team maken
              </button>
            </div>

            <h2>Mijn teams</h2>
            <ul className="pokemon-team-list">
              {teams.length === 0 ? (
                <li className="pokemon-empty-state">Je hebt nog geen team gemaakt.</li>
              ) : (
                teams.map((team, index) => (
                  <li key={index} className={"pokemon-team-item" + (currentTeamIndex === index ? " active" : "")} onClick={() => setCurrentTeamIndex(index)}>
                    <span>{team.name} ({team.members.length}/4)</span>
                    <button onClick={(e) => { e.stopPropagation(); deleteTeam(index); }} className="pokemon-delete-button" aria-label={`Verwijder team ${team.name}`}><i className="bi bi-trash3"></i></button>
                  </li>
                ))
              )}
            </ul>

            <h2>Teamleden {currentTeam && `(${currentTeam.name})`}</h2>
            <ul className="pokemon-member-list">
              {!currentTeam ? (
                <li className="pokemon-empty-state">Selecteer eerst een team.</li>
              ) : currentTeam.members.length === 0 ? (
                <li className="pokemon-empty-state">Dit team heeft nog geen leden.</li>
              ) : (
                currentTeam.members.map((pokemon, index) => (
                  <li key={index} className="pokemon-member-item">
                    <span className="text-capitalize">{pokemon.name}</span>
                    <button onClick={() => deleteMember(index)} className="pokemon-remove-button">Verwijderen</button>
                  </li>
                ))
              )}
            </ul>
            </div>
          </div>

          <div className="col-lg-6">
          <div className="pokemon-team-panel pokemon-picker-panel">
          <div className="pokemon-picker-heading">
            <h2>Beschikbare Pokémon</h2>
            <span>Klik om toe te voegen</span>
          </div>
          <ul className="pokemon-picker-list">
            {pokemons.map(pokemon => {
              const alreadyInTeam = currentTeam ? currentTeam.members.some(member => member.name === pokemon.name) : false;
              const canBeAdded = currentTeam && currentTeam.members.length < 4 && !alreadyInTeam;
              return (
                <li key={pokemon.name} className={"pokemon-picker-item" + (alreadyInTeam ? " is-selected" : "") + (!canBeAdded ? " is-disabled" : "")} onClick={() => { if (canBeAdded) addToTeam(pokemon); }}>
                  <span className="text-capitalize">{pokemon.name}</span>
                  {alreadyInTeam ? <span className="pokemon-team-badge">In team</span> : <i className="bi bi-plus-lg" aria-hidden="true"></i>}
                </li>
              );
            })}
          </ul>
          </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default List;
