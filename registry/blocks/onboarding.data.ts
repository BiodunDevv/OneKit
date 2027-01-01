export interface OnboardingField {
  name: string;
  label: string;
  placeholder?: string;
  type?: 'text' | 'email' | 'url';
  autoComplete?: string;
  optional?: boolean;
}

export interface OnboardingOption {
  value: string;
  label: string;
  about?: string;
}

interface StepBase {
  id: string;
  title: string;
  text?: string;
  optional?: boolean;
}

export type OnboardingStep =
  | (StepBase & { kind: 'fields'; fields: OnboardingField[] })
  | (StepBase & { kind: 'choice'; options: OnboardingOption[]; multiple?: boolean })
  | (StepBase & { kind: 'people'; label: string; placeholder?: string });

export type OnboardingValues = Record<string, string | string[]>;

export const onboardingSteps: OnboardingStep[] = [
  {
    id: 'you',
    kind: 'fields',
    title: 'What should we call you?',
    text: 'Your team will see this name.',
    fields: [
      { name: 'name', label: 'Your name', autoComplete: 'name' },
      { name: 'team', label: 'Team name', autoComplete: 'organization' },
    ],
  },
  {
    id: 'role',
    kind: 'choice',
    title: 'What do you do?',
    text: 'We use this to set up your first screen.',
    options: [
      { value: 'design', label: 'Design', about: 'Screens, brands and ideas' },
      { value: 'build', label: 'Build', about: 'Websites and apps' },
      { value: 'write', label: 'Write', about: 'Words, guides and posts' },
      { value: 'run', label: 'Run things', about: 'Plans, people and budgets' },
    ],
  },
  {
    id: 'goals',
    kind: 'choice',
    multiple: true,
    optional: true,
    title: 'What will you use it for?',
    text: 'Choose as many as you like.',
    options: [
      { value: 'plan', label: 'Plan work' },
      { value: 'share', label: 'Share files' },
      { value: 'notes', label: 'Keep notes' },
      { value: 'review', label: 'Review designs' },
      { value: 'clients', label: 'Work with clients' },
    ],
  },
  {
    id: 'people',
    kind: 'people',
    optional: true,
    title: 'Who do you work with?',
    text: 'Add their email addresses. You can also do this later.',
    label: 'Email addresses',
    placeholder: 'name@example.com',
  },
];
