export const teamsStorageKey = "abdulkadir-pokemon-teams";

function createId() {
    return globalThis.crypto?.randomUUID?.() || `team-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function normalizeTeam(team) {
    if (!team || typeof team.name !== "string") return null;
    const name = team.name.trim();
    if (!name) return null;

    const members = Array.isArray(team.members)
        ? team.members.filter(member => member && typeof member.name === "string")
        : [];

    return {
        id: typeof team.id === "string" && team.id ? team.id : createId(),
        name,
        members: [...new Map(members.map(member => [member.name, member])).values()].slice(0, 4),
    };
}

export function loadTeams(storage) {
    try {
        const targetStorage = storage || globalThis.localStorage;
        const teams = JSON.parse(targetStorage.getItem(teamsStorageKey));
        return Array.isArray(teams) ? teams.map(normalizeTeam).filter(Boolean) : [];
    } catch {
        return [];
    }
}

export function saveTeams(teams, storage) {
    try {
        const targetStorage = storage || globalThis.localStorage;
        targetStorage.setItem(teamsStorageKey, JSON.stringify(teams));
        return true;
    } catch {
        return false;
    }
}

export function createTeam(teams, name) {
    const cleanName = name.trim();
    return cleanName ? [...teams, { id: createId(), name: cleanName, members: [] }] : teams;
}
