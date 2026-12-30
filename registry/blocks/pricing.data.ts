export const plans = [
  {
    id: 'starter',
    name: 'Starter',
    about: 'For one person.',
    monthly: 0,
    yearly: 0,
    features: ['1 project', 'Community help', 'Basic reports'],
  },
  {
    id: 'team',
    name: 'Team',
    about: 'For small teams.',
    monthly: 12,
    yearly: 10,
    featured: true,
    features: ['Unlimited projects', 'Shared folders', 'Priority help'],
  },
  {
    id: 'business',
    name: 'Business',
    about: 'For bigger groups.',
    monthly: 29,
    yearly: 24,
    features: ['Single sign-on', 'Audit log', 'A named contact'],
  },
] as const;
