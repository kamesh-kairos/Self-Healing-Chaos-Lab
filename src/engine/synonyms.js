/**
 * Self-Healing Chaos Lab — UI Generator Engine
 * ---------------------------------------------
 * synonyms.js — Dictionaries of meaning-preserving label variants.
 *
 * Every render, `pickSynonym(rng, key, SYNONYMS)` selects one of these
 * options, so the text on screen changes while still meaning the
 * same thing — the exact behavior a self-healing locator engine
 * needs to be tested against.
 */

export const SYNONYMS = {
  // Auth
  login: ['Login', 'Sign In', 'Authenticate', 'Access Account'],
  logout: ['Logout', 'Sign Out', 'End Session', 'Exit Account'],

  // Form actions
  submit: ['Submit', 'Save', 'Send', 'Confirm'],
  cancel: ['Cancel', 'Discard', 'Dismiss', 'Close'],
  search: ['Search', 'Find', 'Lookup', 'Query'],
  filter: ['Filter', 'Refine', 'Narrow Down', 'Sort By'],
  edit: ['Edit', 'Modify', 'Update', 'Change'],
  delete: ['Delete', 'Remove', 'Erase', 'Discard Item'],
  add: ['Add', 'Create', 'New', 'Insert'],
  view: ['View', 'Open', 'Inspect', 'Preview'],
  export: ['Export', 'Download', 'Extract', 'Pull Data'],
  refresh: ['Refresh', 'Reload', 'Sync', 'Update View'],
  apply: ['Apply', 'Set', 'Use', 'Enable'],

  // Navigation
  dashboard: ['Dashboard', 'Overview', 'Home', 'Control Center'],
  users: ['Users', 'Members', 'People', 'Accounts'],
  orders: ['Orders', 'Transactions', 'Purchases', 'Sales'],
  reports: ['Reports', 'Analytics', 'Insights', 'Statistics'],
  settings: ['Settings', 'Preferences', 'Configuration', 'Options'],

  // Misc UI copy
  welcome: ['Welcome back', 'Good to see you', 'Hello again', 'Glad you are here'],
  notifications: ['Notifications', 'Alerts', 'Updates', 'Activity'],
  profile: ['Profile', 'Account', 'My Details', 'Identity'],
  total: ['Total', 'Sum', 'Aggregate', 'Combined'],
  active: ['Active', 'Live', 'In Progress', 'Running'],
  pending: ['Pending', 'Awaiting', 'Queued', 'On Hold'],
  completed: ['Completed', 'Done', 'Finished', 'Closed'],
  revenue: ['Revenue', 'Income', 'Earnings', 'Turnover'],
  growth: ['Growth', 'Increase', 'Trend', 'Momentum'],
  recentActivity: ['Recent Activity', 'Latest Events', 'Recent Updates', 'Activity Feed'],

  // Table / list headers
  name: ['Name', 'Full Name', 'Display Name', 'Title'],
  email: ['Email', 'Email Address', 'Contact Email', 'E-mail'],
  status: ['Status', 'State', 'Stage', 'Condition'],
  date: ['Date', 'Created On', 'Timestamp', 'Logged At'],
  amount: ['Amount', 'Value', 'Total Cost', 'Price'],
  actions: ['Actions', 'Operations', 'Controls', 'Manage'],
  role: ['Role', 'Access Level', 'Permission Tier', 'Position'],
  id: ['ID', 'Reference', 'Identifier', 'Ref No.'],

  // Modals / drawers
  confirmAction: ['Confirm Action', 'Are You Sure?', 'Please Confirm', 'Verify Action'],
  details: ['Details', 'Information', 'More Info', 'Specifics'],
  closeDrawer: ['Close', 'Collapse', 'Hide Panel', 'Dismiss'],

  // Form fields
  password: ['Password', 'Passphrase', 'Secret Key', 'Access Code'],
  username: ['Username', 'User ID', 'Login Name', 'Handle'],
  description: ['Description', 'Summary', 'Notes', 'Details'],
  category: ['Category', 'Type', 'Group', 'Classification'],

  // Settings
  theme: ['Theme', 'Appearance', 'Display Mode', 'Color Scheme'],
  language: ['Language', 'Locale', 'Region', 'Display Language'],
  security: ['Security', 'Privacy', 'Protection', 'Safety Settings'],
  billing: ['Billing', 'Payments', 'Subscription', 'Invoicing'],
};
