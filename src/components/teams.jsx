import { useEffect, useState } from "react";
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

  const createTeam = () => {
    const name = newTeamName.trim();
    if (!name) return;
    setTeams(prevTeams => [...prevTeams, { name, members: [] }]);
    setCurrentTeamIndex(teams.length);
    setNewTeamName("");
  };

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

  const addToTeam = (pokemon) => {
    if (!currentTeam || currentTeam.members.length >= 4) return;
    setTeams(prev => prev.map((team, i) => i === currentTeamIndex ? { ...team, members: [...team.members, pokemon] } : team));
  };

  const deleteMember = (memberIndex) => {
    if (currentTeamIndex === null) return;
    if (!window.confirm("Weet je zeker dat je deze Pokémon uit het team wilt verwijderen?")) return;
    setTeams(prev => prev.map((team, i) => i === currentTeamIndex ? { ...team, members: team.members.filter((_, mi) => mi !== memberIndex) } : team));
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
                <div className="input-group">
                  <input type="text" className="form-control" placeholder="Teamnaam" value={newTeamName} onChange={(event) => setNewTeamName(event.target.value)} />
                  <button className="btn btn-primary" onClick={createTeam} disabled={!newTeamName.trim()}>Aanmaken</button>
                </div>
              </div>
            </div>

            <div className="card shadow-sm mb-4">
              <div className="card-body">
                <h2 className="h5">Mijn teams</h2>
                <div className="list-group">
                  {teams.length === 0 ? (
                    <div className="list-group-item text-secondary">Nog geen teams aangemaakt.</div>
                  ) : teams.map((team, index) => (
                    <button key={index} type="button" className={`list-group-item list-group-item-action d-flex justify-content-between align-items-center${currentTeamIndex === index ? " active" : ""}`} onClick={() => setCurrentTeamIndex(index)}>
                      <span>{team.name} ({team.members.length}/4)</span>
                      <span className="btn btn-sm btn-danger" onClick={(event) => { event.stopPropagation(); deleteTeam(index); }}>Verwijder</span>
                    </button>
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
                    <li key={index} className="list-group-item px-0 d-flex justify-content-between align-items-center">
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
