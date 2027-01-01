'use client';

import { Trash2, Undo2 } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  type ComponentPropsWithRef,
  type FormEvent,
  Fragment,
  useId,
  useRef,
  useState,
} from 'react';
import { SPRING_LAYOUT } from '@/lib/ease';
import { useMessages } from '@/lib/messages';
import { cn } from '@/lib/utils';
import { Avatar } from '@/registry/ui/avatar-group';
import { Button } from '@/registry/ui/button';
import { Checkbox } from '@/registry/ui/checkbox';
import { Input } from '@/registry/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/registry/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/registry/ui/tabs';
import {
  type TeamAbility,
  type TeamRole,
  teamAbilities,
  teamPermissions,
  teamRoles,
} from './team-permissions.data';

export type { TeamAbility, TeamRole } from './team-permissions.data';

export const teamPermissionsMessages = {
  title: 'Team',
  people: 'People',
  permissions: 'Permissions',
  invite: 'Invite',
  email: 'Email address',
  inviteRole: 'Role for the invite',
  role: 'Role for {name}',
  badEmail: 'Enter a full email address.',
  already: 'They are already on the team.',
  invited: '{email} invited.',
  waiting: 'Invited',
  you: 'You',
  remove: 'Remove {name}',
  removed: '{name} removed.',
  undo: 'Undo',
  ability: 'What people can do',
  allow: '{role}: {ability}',
  locked: '{role} always has every permission.',
  failed: 'That did not save. Try again.',
};

export type TeamPermissionsMessages = typeof teamPermissionsMessages;

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  photo?: string;
  you?: boolean;
  invited?: boolean;
}

export type TeamChange =
  | { type: 'invite'; email: string; role: string }
  | { type: 'role'; member: TeamMember; role: string }
  | { type: 'remove'; member: TeamMember }
  | { type: 'restore'; member: TeamMember }
  | { type: 'permission'; role: string; ability: string; allowed: boolean };

export interface TeamPermissionsProps
  extends Omit<ComponentPropsWithRef<'section'>, 'children' | 'onChange'> {
  members: TeamMember[];
  roles?: TeamRole[];
  abilities?: TeamAbility[];
  permissions?: Record<string, string[]>;
  onChange?: (change: TeamChange) => void | Promise<void>;
  defaultTab?: 'people' | 'permissions';
  labels?: Partial<TeamPermissionsMessages>;
}

export function TeamPermissions({
  members: startMembers,
  roles = teamRoles,
  abilities = teamAbilities,
  permissions: startPermissions = teamPermissions,
  onChange,
  defaultTab = 'people',
  labels,
  className,
  ...props
}: TeamPermissionsProps) {
  const say = useMessages('teamPermissions', teamPermissionsMessages, labels);
  const still = useReducedMotion() ?? false;
  const id = useId();
  const open = roles.filter((role) => !role.locked);
  const [members, setMembers] = useState(startMembers);
  const [permissions, setPermissions] = useState(startPermissions);
  const [email, setEmail] = useState('');
  const [inviteRole, setInviteRole] = useState(open.at(-1)?.id ?? '');
  const [problem, setProblem] = useState('');
  const [note, setNote] = useState('');
  const [failed, setFailed] = useState(false);
  const [inviting, setInviting] = useState(false);
  const [gone, setGone] = useState<{ member: TeamMember; at: number } | null>(null);
  const undo = useRef<HTMLButtonElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  const tell = async (change: TeamChange, putBack: () => void) => {
    setFailed(false);
    try {
      await onChange?.(change);
      return true;
    } catch {
      putBack();
      setFailed(true);
      return false;
    }
  };

  const invite = async (event: FormEvent) => {
    event.preventDefault();
    const address = email.trim();
    if (inviting) return;
    if (!/^\S+@\S+\.\S+$/.test(address)) return setProblem(say('badEmail'));
    if (members.some((one) => one.email.toLowerCase() === address.toLowerCase()))
      return setProblem(say('already'));
    setInviting(true);
    const kept = await tell({ type: 'invite', email: address, role: inviteRole }, () => {});
    setInviting(false);
    if (!kept) return;
    setMembers((list) => [
      ...list,
      { id: address, name: address, email: address, role: inviteRole, invited: true },
    ]);
    setEmail('');
    setGone(null);
    setNote(say('invited', { email: address }));
  };

  const changeRole = (member: TeamMember, role: string) => {
    if (member.role === role) return;
    const give = (next: string) =>
      setMembers((list) =>
        list.map((one) => (one.id === member.id ? { ...one, role: next } : one)),
      );
    give(role);
    void tell({ type: 'role', member, role }, () => give(member.role));
  };

  const insert = (member: TeamMember, at: number) =>
    setMembers((list) =>
      list.some((one) => one.id === member.id) ? list : list.toSpliced(at, 0, member),
    );

  const remove = (member: TeamMember) => {
    const at = members.indexOf(member);
    setMembers((list) => list.filter((one) => one.id !== member.id));
    setNote('');
    setGone({ member, at });
    requestAnimationFrame(() => undo.current?.focus());
    void tell({ type: 'remove', member }, () => {
      insert(member, at);
      setGone(null);
    });
  };

  const restore = () => {
    if (!gone) return;
    const { member, at } = gone;
    insert(member, at);
    setGone(null);
    title.current?.focus();
    void tell({ type: 'restore', member }, () =>
      setMembers((list) => list.filter((one) => one.id !== member.id)),
    );
  };

  const allow = (role: string, ability: string, allowed: boolean) => {
    const give = (on: boolean) =>
      setPermissions((all) => {
        const rest = (all[role] ?? []).filter((one) => one !== ability);
        return { ...all, [role]: on ? [...rest, ability] : rest };
      });
    give(allowed);
    void tell({ type: 'permission', role, ability, allowed }, () => give(!allowed));
  };

  const groups = [...new Set(abilities.map((ability) => ability.group))];
  const locked = roles.find((role) => role.locked);

  const pickRole = (value: string, set: (role: string) => void, label: string) => (
    // biome-ignore lint/a11y/useSemanticElements: The select is a button, so a group names it.
    <div role="group" aria-label={label} className="w-32 shrink-0">
      <Select value={value} onValueChange={set}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {open.map((role) => (
            <SelectItem key={role.id} value={role.id}>
              {role.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );

  return (
    <section
      aria-labelledby={`${id}-title`}
      data-slot="team-permissions"
      className={cn('@container w-full max-w-3xl', className)}
      {...props}
    >
      <Tabs defaultValue={defaultTab} variant="segment">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2
            ref={title}
            tabIndex={-1}
            id={`${id}-title`}
            className="font-semibold text-2xl tracking-tight outline-none"
          >
            {say('title')}
          </h2>
          <TabsList aria-labelledby={`${id}-title`} wrapperClassName="w-auto">
            <TabsTrigger value="people">{say('people')}</TabsTrigger>
            <TabsTrigger value="permissions">{say('permissions')}</TabsTrigger>
          </TabsList>
        </div>
        {failed ? (
          <p role="alert" className="mt-4 text-destructive text-sm">
            {say('failed')}
          </p>
        ) : null}

        <TabsContent value="people">
          <form
            noValidate
            onSubmit={invite}
            className="mt-6 flex flex-wrap items-start gap-2 @lg:flex-nowrap"
          >
            <Input
              type="email"
              autoComplete="off"
              aria-label={say('email')}
              placeholder={say('email')}
              value={email}
              error={problem}
              onChange={(value) => {
                setEmail(value);
                setProblem('');
              }}
              className="w-full min-w-0 @lg:flex-1"
              classNames={{ input: 'text-sm' }}
            />
            {pickRole(inviteRole, setInviteRole, say('inviteRole'))}
            <Button type="submit" loading={inviting} className="@max-lg:flex-1">
              {say('invite')}
            </Button>
          </form>

          <div
            role="status"
            className={cn(
              'flex items-center justify-between gap-2 rounded-xl text-sm',
              (gone || note) && 'mt-4 min-h-11 bg-muted py-1.5 ps-4 pe-1.5',
            )}
          >
            <span className="min-w-0 truncate">
              {gone ? say('removed', { name: gone.member.name }) : note}
            </span>
            {gone ? (
              <Button ref={undo} size="sm" variant="ghost" onClick={restore}>
                <Undo2 aria-hidden="true" />
                {say('undo')}
              </Button>
            ) : null}
          </div>

          <ul aria-label={say('people')} className="mt-4 divide-y border-y">
            <AnimatePresence initial={false}>
              {members.map((member) => {
                const fixed = member.you || roles.find((role) => role.id === member.role)?.locked;
                return (
                  <motion.li
                    key={member.id}
                    initial={{ opacity: 0, height: still ? 'auto' : 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: still ? 'auto' : 0 }}
                    transition={still ? { duration: 0 } : SPRING_LAYOUT}
                  >
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 py-3 @md:flex-nowrap">
                      <span aria-hidden="true" className="flex">
                        <Avatar name={member.name} src={member.photo} className="ring-0" />
                      </span>
                      <div className="min-w-0 flex-1 basis-40 text-sm">
                        <p className="flex items-center gap-2">
                          <span className="truncate font-medium">{member.name}</span>
                          {member.you || member.invited ? (
                            <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-muted-foreground text-xs">
                              {say(member.you ? 'you' : 'waiting')}
                            </span>
                          ) : null}
                        </p>
                        {member.email === member.name ? null : (
                          <p className="truncate text-muted-foreground text-xs">{member.email}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-1 @max-md:ms-12">
                        {fixed ? (
                          <span className="inline-flex h-10 w-32 items-center px-4 @max-md:h-6 @max-md:px-0 text-muted-foreground text-sm">
                            {roles.find((role) => role.id === member.role)?.name}
                          </span>
                        ) : (
                          pickRole(
                            member.role,
                            (role) => changeRole(member, role),
                            say('role', { name: member.name }),
                          )
                        )}
                        {fixed ? (
                          <span className="size-9" />
                        ) : (
                          <button
                            type="button"
                            aria-label={say('remove', { name: member.name })}
                            onClick={() => remove(member)}
                            className="grid size-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive focus-visible:outline-2 focus-visible:outline-ring"
                          >
                            <Trash2 aria-hidden="true" className="size-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>
        </TabsContent>

        <TabsContent value="permissions">
          <section
            aria-label={say('permissions')}
            // biome-ignore lint/a11y/noNoninteractiveTabindex: A wide table needs to scroll with the keyboard.
            tabIndex={0}
            className="mt-6 overflow-x-auto rounded-sm focus-visible:outline-2 focus-visible:outline-ring"
          >
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b align-bottom">
                  <th scope="col" className="min-w-36 pb-3 text-start font-normal">
                    <span className="text-muted-foreground text-xs">{say('ability')}</span>
                  </th>
                  {roles.map((role) => (
                    <th key={role.id} scope="col" className="w-20 px-1 pb-3 font-medium @lg:w-36">
                      {role.name}
                      <span className="block text-balance font-normal text-muted-foreground text-xs @max-lg:sr-only">
                        {role.about}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {groups.map((group) => (
                  <Fragment key={group}>
                    <tr>
                      <th
                        scope="colgroup"
                        colSpan={roles.length + 1}
                        className="pt-5 pb-1.5 text-start font-semibold"
                      >
                        {group}
                      </th>
                    </tr>
                    {abilities
                      .filter((ability) => ability.group === group)
                      .map((ability) => (
                        <tr key={ability.id} className="border-b">
                          <th scope="row" className="py-3 pe-2 text-start font-normal">
                            {ability.name}
                          </th>
                          {roles.map((role) => (
                            <td key={role.id} className="px-1 py-3 text-center">
                              <Checkbox
                                aria-label={say('allow', {
                                  role: role.name,
                                  ability: ability.name,
                                })}
                                checked={
                                  role.locked ||
                                  (permissions[role.id]?.includes(ability.id) ?? false)
                                }
                                disabled={role.locked}
                                onCheckedChange={(on) => allow(role.id, ability.id, on)}
                                className="align-middle"
                              />
                            </td>
                          ))}
                        </tr>
                      ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </section>
          {locked ? (
            <p className="mt-4 text-muted-foreground text-xs">
              {say('locked', { role: locked.name })}
            </p>
          ) : null}
        </TabsContent>
      </Tabs>
    </section>
  );
}
