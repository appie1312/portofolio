import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/rijschool.scss";

const instructors = [
    { id: 1, name: "Li Zhan", mobile: "06-28493827", employedSince: "17-04-2015", stars: 3 },
    { id: 2, name: "Leroy Boerhaven", mobile: "06-39398734", employedSince: "25-06-2018", stars: 1 },
    { id: 3, name: "Yoeri Van Veen", mobile: "06-24383291", employedSince: "12-05-2010", stars: 3 },
    { id: 4, name: "Bert Van Sali", mobile: "06-48293823", employedSince: "10-01-2023", stars: 4 },
    { id: 5, name: "Mohammed El Yassidi", mobile: "06-34291234", employedSince: "14-06-2010", stars: 5 },
];

const vehicleTypes = {
    1: { name: "Personenauto", license: "B" },
    2: { name: "Vrachtwagen", license: "C" },
    3: { name: "Bus", license: "D" },
    4: { name: "Bromfiets", license: "AM" },
};

const initialVehicles = [
    { id: 1, plate: "AU-67-IO", model: "Golf", year: "2017", fuel: "Diesel", typeId: 1 },
    { id: 2, plate: "TR-24-OP", model: "DAF", year: "2019", fuel: "Diesel", typeId: 2 },
    { id: 3, plate: "TH-78-KL", model: "Mercedes", year: "2023", fuel: "Benzine", typeId: 1 },
    { id: 4, plate: "90-KL-TR", model: "Fiat 500", year: "2021", fuel: "Benzine", typeId: 1 },
    { id: 5, plate: "34-TK-LP", model: "Scania", year: "2015", fuel: "Diesel", typeId: 2 },
    { id: 6, plate: "YY-OP-78", model: "BMW M5", year: "2022", fuel: "Diesel", typeId: 1 },
    { id: 7, plate: "UU-HH-JK", model: "M.A.N", year: "2017", fuel: "Diesel", typeId: 2 },
    { id: 8, plate: "ST-FZ-28", model: "Citroën", year: "2018", fuel: "Elektrisch", typeId: 1 },
    { id: 9, plate: "123-FR-T", model: "Piaggio ZIP", year: "2021", fuel: "Benzine", typeId: 4 },
    { id: 10, plate: "DRS-52-P", model: "Vespa", year: "2022", fuel: "Benzine", typeId: 4 },
    { id: 11, plate: "STP-12-U", model: "Kymco", year: "2022", fuel: "Benzine", typeId: 4 },
    { id: 12, plate: "45-SD-23", model: "Renault", year: "2023", fuel: "Diesel", typeId: 3 },
];

const initialAssignments = { 1: 5, 2: 5, 3: 1, 4: 4, 5: 1, 9: 1, 10: 5 };

export default function Rijschool() {
    const [view, setView] = useState("dashboard");
    const [vehicles, setVehicles] = useState(initialVehicles);
    const [assignments, setAssignments] = useState(initialAssignments);
    const [selectedInstructorId, setSelectedInstructorId] = useState(null);
    const [editingVehicle, setEditingVehicle] = useState(null);
    const [message, setMessage] = useState("");

    const selectedInstructor = instructors.find((instructor) => instructor.id === selectedInstructorId);
    const assignedVehicles = vehicles.filter((vehicle) => assignments[vehicle.id] === selectedInstructorId);
    const availableVehicles = vehicles.filter((vehicle) => !assignments[vehicle.id]);
    const assignedCount = Object.keys(assignments).length;
    const availableCount = vehicles.length - assignedCount;

    const openInstructor = (instructorId) => {
        setSelectedInstructorId(instructorId);
        setEditingVehicle(null);
        setView("instructor");
    };

    const assignVehicle = (vehicleId) => {
        setAssignments((current) => ({ ...current, [vehicleId]: selectedInstructorId }));
        setMessage("Het voertuig is gekoppeld aan de instructeur.");
    };

    const removeAssignment = (vehicleId) => {
        setAssignments((current) => {
            const updatedAssignments = { ...current };
            delete updatedAssignments[vehicleId];
            return updatedAssignments;
        });
        setMessage("De koppeling met het voertuig is verwijderd.");
    };

    const deleteVehicle = (vehicleId) => {
        if (assignments[vehicleId]) {
            setMessage("Ontkoppel het voertuig eerst van de instructeur.");
            return;
        }

        setVehicles((current) => current.filter((vehicle) => vehicle.id !== vehicleId));
        setMessage("Het voertuig is verwijderd uit de demo.");
    };

    const startEditing = (vehicle) => {
        setEditingVehicle({ ...vehicle, instructorId: assignments[vehicle.id] || selectedInstructorId || "" });
        setView("edit");
    };

    const saveVehicle = (event) => {
        event.preventDefault();
        setVehicles((current) => current.map((vehicle) => vehicle.id === editingVehicle.id ? {
            id: editingVehicle.id,
            plate: editingVehicle.plate,
            model: editingVehicle.model,
            year: editingVehicle.year,
            fuel: editingVehicle.fuel,
            typeId: Number(editingVehicle.typeId),
        } : vehicle));
        setAssignments((current) => ({ ...current, [editingVehicle.id]: Number(editingVehicle.instructorId) }));
        setSelectedInstructorId(Number(editingVehicle.instructorId));
        setMessage("De voertuiggegevens zijn gewijzigd.");
        setView("instructor");
    };

    return (
        <main className="driving-demo-page">
            <nav className="navbar navbar-expand-lg driving-demo-nav">
                <div className="container">
                    <button className="navbar-brand btn p-0 border-0 driving-brand" onClick={() => setView("dashboard")}>
                        <span>R</span> Rijvaardig
                    </button>
                    <div className="d-flex flex-wrap gap-2">
                        <button className="btn btn-sm driving-nav-button" onClick={() => setView("dashboard")}>Dashboard</button>
                        <button className="btn btn-sm driving-nav-button" onClick={() => setView("instructors")}>Instructeurs</button>
                        <button className="btn btn-sm driving-nav-button" onClick={() => setView("vehicles")}>Voertuigen</button>
                        <Link className="btn btn-sm driving-nav-button driving-nav-button-primary" to="/projecten">Portfolio</Link>
                    </div>
                </div>
            </nav>

            <div className="container py-4 py-md-5">
                {message && <div className="alert alert-dismissible driving-alert" role="status" aria-live="polite"><span>{message}</span><button className="btn-close" onClick={() => setMessage("")} aria-label="Melding sluiten"></button></div>}

                {view === "dashboard" && (
                    <>
                        <div className="driving-hero-card mb-4">
                            <div className="row g-4 align-items-center">
                                <div className="col-lg-7">
                                    <span className="driving-badge mb-3">React demo</span>
                                    <h1 className="display-6 fw-bold">Autorijschool Rijvaardig</h1>
                                    <p className="driving-hero-text mb-4">
                                        Een overzichtelijke demo voor het beheren van instructeurs, lesvoertuigen en
                                        toewijzingen. Modern, helder en zonder overbodige drukte.
                                    </p>
                                    <p className="driving-demo-note mb-4">
                                        Dit is een fictieve schooldemo. Alle namen, telefoonnummers en voertuiggegevens zijn verzonnen.
                                    </p>
                                    <div className="d-flex flex-wrap gap-2">
                                        <button className="btn driving-action-button" onClick={() => setView("instructors")}>Bekijk instructeurs</button>
                                        <button className="btn driving-secondary-button" onClick={() => setView("vehicles")}>Bekijk voertuigen</button>
                                    </div>
                                </div>
                                <div className="col-lg-5">
                                    <div className="driving-hero-panel">
                                        <div>
                                            <span>Vandaag</span>
                                            <strong>{assignedCount} voertuigen gekoppeld</strong>
                                        </div>
                                        <div>
                                            <span>Beschikbaar</span>
                                            <strong>{availableCount} voertuigen vrij</strong>
                                        </div>
                                        <div>
                                            <span>Team</span>
                                            <strong>{instructors.length} instructeurs actief</strong>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row g-3">
                            <div className="col-md-6"><div className="card h-100 driving-info-card"><div className="card-body"><span className="driving-card-label">Instructeurs</span><h2 className="h5">{instructors.length} instructeurs</h2><p className="mb-0">Bekijk wie er in dienst zijn en welke voertuigen zij gebruiken.</p></div></div></div>
                            <div className="col-md-6"><div className="card h-100 driving-info-card"><div className="card-body"><span className="driving-card-label">Wagenpark</span><h2 className="h5">{vehicles.length} voertuigen</h2><p className="mb-0">Zie direct welke voertuigen zijn toegewezen en wat nog beschikbaar is.</p></div></div></div>
                        </div>
                    </>
                )}

                {view === "instructors" && (
                    <section className="driving-section-shell">
                        <h1 className="h2 fw-bold">Instructeurs in dienst</h1>
                        <p className="driving-section-intro">Aantal instructeurs: {instructors.length}</p>
                        <div className="table-responsive driving-table-wrap">
                            <table className="table table-hover align-middle mb-0 driving-table">
                                <caption className="visually-hidden">Overzicht van instructeurs</caption>
                                <thead className="table-light"><tr><th scope="col">Naam</th><th scope="col">Mobiel</th><th scope="col">In dienst</th><th scope="col">Sterren</th><th scope="col">Acties</th></tr></thead>
                                <tbody>{instructors.map((instructor) => <tr key={instructor.id}><td>{instructor.name}</td><td>{instructor.mobile}</td><td>{instructor.employedSince}</td><td className="driving-stars" aria-label={`${instructor.stars} van 5 sterren`}><span aria-hidden="true">{"★".repeat(instructor.stars)}</span></td><td><button className="btn btn-sm driving-table-button" onClick={() => openInstructor(instructor.id)}>Voertuigen</button></td></tr>)}</tbody>
                            </table>
                        </div>
                    </section>
                )}

                {view === "vehicles" && (
                    <section className="driving-section-shell">
                        <h1 className="h2 fw-bold">Alle voertuigen</h1>
                        <p className="driving-section-intro">Wel en niet toegewezen lesvoertuigen.</p>
                        <div className="table-responsive driving-table-wrap">
                            <table className="table table-hover align-middle mb-0 driving-table">
                                <caption className="visually-hidden">Overzicht van alle lesvoertuigen</caption>
                                <thead className="table-light"><tr><th scope="col">Kenteken</th><th scope="col">Type</th><th scope="col">Bouwjaar</th><th scope="col">Brandstof</th><th scope="col">Instructeur</th><th scope="col">Acties</th></tr></thead>
                                <tbody>{vehicles.map((vehicle) => {
                                    const instructor = instructors.find((item) => item.id === assignments[vehicle.id]);
                                    return <tr key={vehicle.id}><td>{vehicle.plate}</td><td>{vehicle.model}</td><td>{vehicle.year}</td><td>{vehicle.fuel}</td><td>{instructor?.name || "Niet toegewezen"}</td><td><button className="btn btn-sm driving-danger-button" onClick={() => deleteVehicle(vehicle.id)}>Verwijder</button></td></tr>;
                                })}</tbody>
                            </table>
                        </div>
                    </section>
                )}

                {view === "instructor" && selectedInstructor && (
                    <section className="driving-section-shell">
                        <button className="btn btn-sm driving-back-button mb-3" onClick={() => setView("instructors")}>← Terug</button>
                        <h1 className="h2 fw-bold">Voertuigen van {selectedInstructor.name}</h1>
                        <p className="driving-section-intro">In dienst sinds {selectedInstructor.employedSince} · {selectedInstructor.stars} sterren</p>

                        <div className="card mb-4 driving-info-card"><div className="card-body"><h2 className="h5">Beschikbaar voertuig koppelen</h2><div className="d-flex flex-wrap gap-2">{availableVehicles.length === 0 ? <span className="driving-muted-text">Geen voertuigen beschikbaar.</span> : availableVehicles.map((vehicle) => <button key={vehicle.id} className="btn btn-sm driving-chip-button" onClick={() => assignVehicle(vehicle.id)}>{vehicle.plate} · {vehicle.model}</button>)}</div></div></div>

                        <div className="table-responsive driving-table-wrap">
                            <table className="table table-hover align-middle mb-0 driving-table">
                                <caption className="visually-hidden">Voertuigen van {selectedInstructor.name}</caption>
                                <thead className="table-light"><tr><th scope="col">Voertuig</th><th scope="col">Kenteken</th><th scope="col">Brandstof</th><th scope="col">Rijbewijs</th><th scope="col">Acties</th></tr></thead>
                                <tbody>{assignedVehicles.length === 0 ? <tr><td colSpan="5" className="driving-muted-text">Geen voertuigen toegewezen.</td></tr> : assignedVehicles.map((vehicle) => <tr key={vehicle.id}><td>{vehicleTypes[vehicle.typeId].name} · {vehicle.model}</td><td>{vehicle.plate}</td><td>{vehicle.fuel}</td><td>{vehicleTypes[vehicle.typeId].license}</td><td><div className="d-flex gap-2"><button className="btn btn-sm driving-table-button" onClick={() => startEditing(vehicle)}>Wijzig</button><button className="btn btn-sm driving-danger-button" onClick={() => removeAssignment(vehicle.id)}>Ontkoppel</button></div></td></tr>)}</tbody>
                            </table>
                        </div>
                    </section>
                )}

                {view === "edit" && editingVehicle && (
                    <section className="card driving-edit-card"><div className="card-body p-4"><h1 className="h3 fw-bold mb-4">Voertuig wijzigen</h1><form onSubmit={saveVehicle} className="row g-3">
                        <div className="col-md-6"><label className="form-label" htmlFor="vehicle-instructor">Instructeur</label><select id="vehicle-instructor" className="form-select" value={editingVehicle.instructorId} onChange={(event) => setEditingVehicle({ ...editingVehicle, instructorId: event.target.value })}>{instructors.map((instructor) => <option key={instructor.id} value={instructor.id}>{instructor.name}</option>)}</select></div>
                        <div className="col-md-6"><label className="form-label" htmlFor="vehicle-type">Type voertuig</label><select id="vehicle-type" className="form-select" value={editingVehicle.typeId} onChange={(event) => setEditingVehicle({ ...editingVehicle, typeId: event.target.value })}>{Object.entries(vehicleTypes).map(([typeId, type]) => <option key={typeId} value={typeId}>{type.name} ({type.license})</option>)}</select></div>
                        <div className="col-md-6"><label className="form-label" htmlFor="vehicle-model">Model</label><input id="vehicle-model" className="form-control" value={editingVehicle.model} onChange={(event) => setEditingVehicle({ ...editingVehicle, model: event.target.value })} required /></div>
                        <div className="col-md-6"><label className="form-label" htmlFor="vehicle-plate">Kenteken</label><input id="vehicle-plate" className="form-control" value={editingVehicle.plate} onChange={(event) => setEditingVehicle({ ...editingVehicle, plate: event.target.value.toUpperCase() })} maxLength="10" required /></div>
                        <div className="col-md-6"><label className="form-label" htmlFor="vehicle-year">Bouwjaar</label><input id="vehicle-year" className="form-control" type="number" min="1950" max="2100" value={editingVehicle.year} onChange={(event) => setEditingVehicle({ ...editingVehicle, year: event.target.value })} required /></div>
                        <div className="col-md-6"><label className="form-label" htmlFor="vehicle-fuel">Brandstof</label><select id="vehicle-fuel" className="form-select" value={editingVehicle.fuel} onChange={(event) => setEditingVehicle({ ...editingVehicle, fuel: event.target.value })}><option>Benzine</option><option>Diesel</option><option>Elektrisch</option></select></div>
                        <div className="col-12 d-flex gap-2"><button className="btn driving-action-button" type="submit">Opslaan</button><button className="btn driving-back-button" type="button" onClick={() => setView("instructor")}>Annuleren</button></div>
                    </form></div></section>
                )}
            </div>
        </main>
    );
}
