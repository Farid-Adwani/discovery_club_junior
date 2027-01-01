/** The same person can be an admin account and a team member record: they are matched by name */
export const personKey = (name: string) => name.trim().replace(/\s+/g, ' ').toLowerCase();
