'use client';

import { Check, ChevronsUpDown, Ellipsis, PanelLeft, Plus } from 'lucide-react';
import { type CSSProperties, type ReactNode, useState } from 'react';
import { cn } from '@/lib/utils';
import { useMessages } from '@/registry/lib/i18n';
import {
  AnimatedSidebar,
  AnimatedSidebarContent,
  AnimatedSidebarFooter,
  AnimatedSidebarGroup,
  AnimatedSidebarGroupLabel,
  AnimatedSidebarHeader,
  AnimatedSidebarInset,
  AnimatedSidebarMenu,
  AnimatedSidebarMenuButton,
  AnimatedSidebarMenuItem,
  AnimatedSidebarMenuSub,
  AnimatedSidebarMenuSubButton,
  AnimatedSidebarMenuSubItem,
  type AnimatedSidebarProps,
  AnimatedSidebarProvider,
  AnimatedSidebarRail,
  AnimatedSidebarTrigger,
  useAnimatedSidebar,
} from '@/registry/ui/animated-sidebar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/registry/ui/dropdown-menu';

export const workspaceSidebarMessages = {
  label: 'Workspace',
  toggle: 'Show or hide the sidebar',
  teams: 'Teams',
  addTeam: 'Add a team',
  projects: 'Projects',
  more: 'More for {name}',
  switchTeam: 'Switch team, {name}',
  account: 'Account, {name}',
};

export type WorkspaceSidebarMessages = typeof workspaceSidebarMessages;

export interface WorkspaceTeam {
  id: string;
  name: string;
  about?: string;
  logo: ReactNode;
}

export interface WorkspaceLink {
  id: string;
  label: string;
  href?: string;
  icon?: ReactNode;
  badge?: ReactNode;
  children?: Omit<WorkspaceLink, 'children' | 'icon' | 'badge'>[];
}

export interface WorkspaceAction {
  label: string;
  icon?: ReactNode;
  danger?: boolean;
  onSelect?: () => void;
}

export interface WorkspaceSidebarProps {
  teams: WorkspaceTeam[];
  onTeamChange?: (id: string) => void;
  onAddTeam?: () => void;
  sections: { label?: string; links: WorkspaceLink[] }[];
  projects?: WorkspaceLink[];
  projectActions?: (project: WorkspaceLink) => WorkspaceAction[];
  secondary?: WorkspaceLink[];
  user: { name: string; email: string; image?: string };
  userActions?: WorkspaceAction[];
  current?: string;
  defaultCurrent?: string;
  onNavigate?: (id: string) => void;
  side?: AnimatedSidebarProps['side'];
  variant?: AnimatedSidebarProps['variant'];
  collapsible?: AnimatedSidebarProps['collapsible'];
  defaultOpen?: boolean;
  header?: ReactNode;
  children?: ReactNode;
  className?: string;
  labels?: Partial<WorkspaceSidebarMessages>;
}

const person =
  'relative flex min-h-12 w-full items-center gap-2.5 overflow-hidden rounded-xl p-1.5 text-left text-sm transition-colors hover:bg-muted/70 focus-visible:outline-2 focus-visible:outline-ring aria-expanded:bg-muted/70';
const folded = 'group-data-[state=collapsed]/sidebar:hidden';

const floatingRoom = {
  '--sidebar-width': '17rem',
  '--sidebar-width-icon': '5.25rem',
} as CSSProperties;

function WorkspaceItem({
  link,
  current,
  wide,
  onWide,
  onGo,
}: {
  link: WorkspaceLink;
  current?: string;
  wide: boolean;
  onWide: (wide: boolean) => void;
  onGo: (id: string) => void;
}) {
  const { open, isMobile, setOpen } = useAnimatedSidebar();
  const closed = !open && !isMobile;
  const inside = link.children?.some((child) => child.id === current) ?? false;

  const press = () => {
    if (!link.children) return onGo(link.id);
    if (closed) {
      setOpen(true);
      if (!wide) onWide(true);
    } else onWide(!wide);
  };

  return (
    <AnimatedSidebarMenuItem>
      <AnimatedSidebarMenuButton
        icon={<span className="contents [&_svg]:size-4.5">{link.icon}</span>}
        badge={link.badge}
        href={link.children ? undefined : link.href}
        isActive={current === link.id || (inside && (closed || !wide))}
        ariaExpanded={link.children ? wide && !closed : undefined}
        onSelect={press}
        className="rounded-xl"
      >
        {link.label}
      </AnimatedSidebarMenuButton>
      {link.children ? (
        <AnimatedSidebarMenuSub open={wide}>
          {link.children.map((child) => (
            <AnimatedSidebarMenuSubItem key={child.id}>
              <AnimatedSidebarMenuSubButton
                href={child.href}
                isActive={current === child.id}
                onSelect={() => onGo(child.id)}
              >
                {child.label}
              </AnimatedSidebarMenuSubButton>
            </AnimatedSidebarMenuSubItem>
          ))}
        </AnimatedSidebarMenuSub>
      ) : null}
    </AnimatedSidebarMenuItem>
  );
}

export function WorkspaceSidebar({
  teams,
  onTeamChange,
  onAddTeam,
  sections,
  projects,
  projectActions,
  secondary,
  user,
  userActions = [],
  current: given,
  defaultCurrent,
  onNavigate,
  side = 'left',
  variant = 'sidebar',
  collapsible = 'icon',
  defaultOpen = true,
  header,
  children,
  className,
  labels,
}: WorkspaceSidebarProps) {
  const t = useMessages('workspaceSidebar', workspaceSidebarMessages, labels);
  const [inner, setInner] = useState(defaultCurrent ?? sections[0]?.links[0]?.id);
  const current = given ?? inner;
  const [team, setTeam] = useState(teams[0]?.id);
  const [open, setOpen] = useState<string[]>(() =>
    sections.flatMap(({ links }) =>
      links
        .filter((link) => link.children?.some((child) => child.id === current))
        .map(({ id }) => id),
    ),
  );
  const shown = teams.find((item) => item.id === team) ?? teams[0];

  const go = (id: string) => {
    if (given === undefined) setInner(id);
    onNavigate?.(id);
  };

  const item = (link: WorkspaceLink) => (
    <WorkspaceItem
      key={link.id}
      link={link}
      current={current}
      wide={open.includes(link.id)}
      onWide={(next) =>
        setOpen((all) => (next ? [...all, link.id] : all.filter((id) => id !== link.id)))
      }
      onGo={go}
    />
  );

  const menu = (actions: WorkspaceAction[]) =>
    actions.map((action) => (
      <DropdownMenuItem
        key={action.label}
        tone={action.danger ? 'destructive' : 'default'}
        onSelect={action.onSelect}
      >
        <span className="flex items-center gap-2.5 [&_svg]:size-4">
          {action.icon}
          {action.label}
        </span>
      </DropdownMenuItem>
    ));

  return (
    <AnimatedSidebarProvider
      defaultOpen={defaultOpen}
      className={cn('min-h-0', variant === 'inset' && 'bg-muted/50', className)}
    >
      <AnimatedSidebar
        ariaLabel={t('label')}
        side={side}
        variant={variant}
        collapsible={collapsible}
        className="min-h-0"
        style={variant === 'floating' ? floatingRoom : undefined}
        panelClassName={cn(
          variant === 'sidebar' && 'h-full',
          variant === 'floating' && 'h-[calc(100%-1rem)] w-[calc(100%-1rem)] bg-card',
          variant === 'inset' && 'm-0 h-full rounded-none bg-transparent',
        )}
      >
        <AnimatedSidebarHeader className="p-2.5">
          <DropdownMenu>
            <DropdownMenuTrigger>
              <button type="button" className={person}>
                <span
                  aria-hidden="true"
                  className="grid size-9 shrink-0 place-items-center rounded-[0.625rem] bg-primary text-primary-foreground [&_svg]:size-4.5"
                >
                  {shown?.logo}
                </span>
                <span aria-hidden="true" className={cn('min-w-0 flex-1 leading-tight', folded)}>
                  <span className="block truncate font-semibold">{shown?.name}</span>
                  <span className="block truncate text-muted-foreground text-xs">
                    {shown?.about}
                  </span>
                </span>
                <ChevronsUpDown
                  aria-hidden="true"
                  className={cn('size-4 shrink-0 text-muted-foreground', folded)}
                />
                <span className="sr-only">
                  {t('switchTeam', { name: [shown?.name, shown?.about].filter(Boolean).join(' ') })}
                </span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="min-w-60">
              <DropdownMenuLabel>{t('teams')}</DropdownMenuLabel>
              {teams.map((option) => (
                <DropdownMenuItem
                  key={option.id}
                  textValue={option.name}
                  onSelect={() => {
                    setTeam(option.id);
                    onTeamChange?.(option.id);
                  }}
                >
                  <span className="flex w-full items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="grid size-6 place-items-center rounded-md border [&_svg]:size-3.5"
                    >
                      {option.logo}
                    </span>
                    {option.name}
                    {option.id === shown?.id ? (
                      <Check aria-hidden="true" className="ml-auto size-4" />
                    ) : null}
                  </span>
                </DropdownMenuItem>
              ))}
              {onAddTeam ? (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onSelect={onAddTeam}>
                    <span className="flex items-center gap-2.5">
                      <Plus aria-hidden="true" className="mx-1 size-4" />
                      {t('addTeam')}
                    </span>
                  </DropdownMenuItem>
                </>
              ) : null}
            </DropdownMenuContent>
          </DropdownMenu>
        </AnimatedSidebarHeader>

        <AnimatedSidebarContent className="px-1.5 [scrollbar-width:none]">
          {sections.map((section, at) => (
            <AnimatedSidebarGroup key={section.label ?? at}>
              {section.label ? (
                <AnimatedSidebarGroupLabel className="text-xs normal-case tracking-normal">
                  {section.label}
                </AnimatedSidebarGroupLabel>
              ) : null}
              <AnimatedSidebarMenu aria-label={section.label} hoverPillClassName="rounded-xl">
                {section.links.map(item)}
              </AnimatedSidebarMenu>
            </AnimatedSidebarGroup>
          ))}
          {projects?.length ? (
            <AnimatedSidebarGroup className={folded}>
              <AnimatedSidebarGroupLabel className="text-xs normal-case tracking-normal">
                {t('projects')}
              </AnimatedSidebarGroupLabel>
              <AnimatedSidebarMenu aria-label={t('projects')} hoverPillClassName="rounded-xl">
                {projects.map((project) => (
                  <AnimatedSidebarMenuItem key={project.id} className="group/project">
                    <AnimatedSidebarMenuButton
                      icon={<span className="contents [&_svg]:size-4.5">{project.icon}</span>}
                      href={project.href}
                      isActive={current === project.id}
                      onSelect={() => go(project.id)}
                      className={cn('rounded-xl', projectActions && 'pr-10')}
                    >
                      {project.label}
                    </AnimatedSidebarMenuButton>
                    {projectActions ? (
                      <span className="absolute top-0.5 right-0.5 z-20 opacity-0 transition-opacity focus-within:opacity-100 group-hover/project:opacity-100 has-aria-expanded:opacity-100 pointer-coarse:opacity-100">
                        <DropdownMenu>
                          <DropdownMenuTrigger>
                            <button
                              type="button"
                              aria-label={t('more', { name: project.label })}
                              className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
                            >
                              <Ellipsis aria-hidden="true" className="size-4" />
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {menu(projectActions(project))}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </span>
                    ) : null}
                  </AnimatedSidebarMenuItem>
                ))}
              </AnimatedSidebarMenu>
            </AnimatedSidebarGroup>
          ) : null}
          {secondary?.length ? (
            <AnimatedSidebarGroup className="mt-auto">
              <AnimatedSidebarMenu hoverPillClassName="rounded-xl">
                {secondary.map(item)}
              </AnimatedSidebarMenu>
            </AnimatedSidebarGroup>
          ) : null}
        </AnimatedSidebarContent>

        <AnimatedSidebarFooter className="p-2.5">
          <DropdownMenu>
            <DropdownMenuTrigger>
              <button type="button" className={person}>
                {user.image ? (
                  <img
                    src={user.image}
                    alt=""
                    className="size-9 shrink-0 rounded-[0.625rem] object-cover"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="grid size-9 shrink-0 place-items-center rounded-[0.625rem] bg-muted font-semibold text-xs"
                  >
                    {user.name
                      .split(' ')
                      .map((word) => word[0])
                      .slice(0, 2)
                      .join('')}
                  </span>
                )}
                <span aria-hidden="true" className={cn('min-w-0 flex-1 leading-tight', folded)}>
                  <span className="block truncate font-semibold">{user.name}</span>
                  <span className="block truncate text-muted-foreground text-xs">{user.email}</span>
                </span>
                <ChevronsUpDown
                  aria-hidden="true"
                  className={cn('size-4 shrink-0 text-muted-foreground', folded)}
                />
                <span className="sr-only">
                  {t('account', { name: [user.name, user.email].filter(Boolean).join(' ') })}
                </span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top" align="start" className="min-w-56">
              {menu(userActions)}
            </DropdownMenuContent>
          </DropdownMenu>
        </AnimatedSidebarFooter>
        {collapsible === 'none' ? null : <AnimatedSidebarRail />}
      </AnimatedSidebar>

      <AnimatedSidebarInset
        className={cn('min-h-0 overflow-hidden', variant === 'inset' && 'border bg-card')}
      >
        <header className="flex h-14 shrink-0 items-center gap-2 border-b px-3">
          <AnimatedSidebarTrigger
            aria-label={t('toggle')}
            className="size-9 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <PanelLeft
              aria-hidden="true"
              className={cn('size-4', side === 'right' && '-scale-x-100')}
            />
          </AnimatedSidebarTrigger>
          <span aria-hidden="true" className="h-4 w-px bg-border" />
          <div className="flex min-w-0 flex-1 items-center gap-2 text-sm">{header}</div>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
      </AnimatedSidebarInset>
    </AnimatedSidebarProvider>
  );
}
