// Adapt this object to the exact PlatformModule/manifest interface in your shared core.
export const eventsManifest = {
  id: 'events',
  name: 'Events',
  description: 'Create, discover, and join community events.',
  enabled: true,
  routes: [
    { path: '/events', label: 'Events' },
  ],
};
