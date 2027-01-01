export interface TeamRole {
  id: string;
  name: string;
  about: string;
  locked?: boolean;
}

export interface TeamAbility {
  id: string;
  name: string;
  group: string;
}

export const teamRoles: TeamRole[] = [
  { id: 'owner', name: 'Owner', about: 'Can do everything', locked: true },
  { id: 'editor', name: 'Editor', about: 'Can change projects' },
  { id: 'viewer', name: 'Viewer', about: 'Can look and comment' },
];

export const teamAbilities: TeamAbility[] = [
  { id: 'view', name: 'See projects', group: 'Projects' },
  { id: 'comment', name: 'Leave comments', group: 'Projects' },
  { id: 'edit', name: 'Change projects', group: 'Projects' },
  { id: 'remove', name: 'Delete projects', group: 'Projects' },
  { id: 'invite', name: 'Invite people', group: 'Team' },
  { id: 'billing', name: 'See and pay bills', group: 'Team' },
];

export const teamPermissions: Record<string, string[]> = {
  owner: teamAbilities.map((ability) => ability.id),
  editor: ['view', 'comment', 'edit', 'invite'],
  viewer: ['view', 'comment'],
};
