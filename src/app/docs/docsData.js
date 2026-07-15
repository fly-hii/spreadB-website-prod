// ──────────────────────────────────────────────────
// SpreadB Documentation Structure
// ──────────────────────────────────────────────────

export const DOC_SECTIONS = [
  {
    id: 'getting-started',
    label: 'Getting Started',
    icon: '🚀',
    color: '#E8734A',
    items: [
      { id: 'welcome', label: 'Welcome', slug: 'welcome' },
      { id: 'what-is-spreadb', label: 'What is SpreadB?', slug: 'what-is-spreadb' },
      { id: 'platform-overview', label: 'Platform Overview', slug: 'platform-overview' },
      { id: 'features', label: 'Features', slug: 'features' },
      { id: 'system-requirements', label: 'System Requirements', slug: 'system-requirements' },
    ],
  },
  {
    id: 'installation',
    label: 'Installation',
    icon: '📱',
    color: '#C4963A',
    items: [
      { id: 'create-account', label: 'Create an Account', slug: 'create-account' },
      { id: 'download-app', label: 'Download Mobile App', slug: 'download-app' },
      { id: 'install-android', label: 'Install on Android', slug: 'install-android' },
      { id: 'install-ios', label: 'Install on iOS', slug: 'install-ios' },
      { id: 'first-login', label: 'First Login', slug: 'first-login' },
      { id: 'verify-email', label: 'Verify Email', slug: 'verify-email' },
      { id: 'complete-profile', label: 'Complete Profile', slug: 'complete-profile' },
    ],
  },
  {
    id: 'quick-start',
    label: 'Quick Start',
    icon: '⚡',
    color: '#2D8B75',
    items: [
      { id: 'first-campaign', label: 'Create Your First Campaign', slug: 'first-campaign' },
      { id: 'first-application', label: 'Apply to Your First Campaign', slug: 'first-application' },
      { id: 'first-payment', label: 'Complete Your First Payment', slug: 'first-payment' },
      { id: 'dashboard-tour', label: 'Dashboard Tour', slug: 'dashboard-tour' },
    ],
  },
  {
    id: 'brand-owner-guide',
    label: 'Brand Owner Guide',
    icon: '🏢',
    color: '#4A8FD4',
    items: [
      { id: 'brand-intro', label: 'Introduction', slug: 'brand-intro' },
      { id: 'brand-profile', label: 'Creating Brand Profile', slug: 'brand-profile' },
      { id: 'wallet-setup', label: 'Wallet Setup', slug: 'wallet-setup' },
      { id: 'add-bank', label: 'Add Bank Account', slug: 'add-bank' },
      { id: 'buy-balance', label: 'Buy Wallet Balance', slug: 'buy-balance' },
      { id: 'create-campaign', label: 'Create Campaign', slug: 'create-campaign' },
      { id: 'manage-campaign', label: 'Manage Campaign', slug: 'manage-campaign' },
      { id: 'view-applicants', label: 'View Applicants', slug: 'view-applicants' },
      { id: 'accept-influencer', label: 'Accept Influencer', slug: 'accept-influencer' },
      { id: 'generate-agreement', label: 'Generate Agreement', slug: 'generate-agreement' },
      { id: 'release-payment', label: 'Release Payment', slug: 'release-payment' },
      { id: 'campaign-analytics', label: 'Campaign Analytics', slug: 'campaign-analytics' },
    ],
  },
  {
    id: 'influencer-guide',
    label: 'Influencer Guide',
    icon: '🌟',
    color: '#E8734A',
    items: [
      { id: 'influencer-intro', label: 'Introduction', slug: 'influencer-intro' },
      { id: 'influencer-profile', label: 'Create Influencer Profile', slug: 'influencer-profile' },
      { id: 'verify-account', label: 'Verify Account', slug: 'verify-account' },
      { id: 'browse-campaigns', label: 'Browse Campaigns', slug: 'browse-campaigns' },
      { id: 'search-campaigns', label: 'Search Campaigns', slug: 'search-campaigns' },
      { id: 'apply-campaign', label: 'Apply for Campaign', slug: 'apply-campaign' },
      { id: 'boost-application', label: 'Boost Application', slug: 'boost-application' },
      { id: 'view-applications', label: 'View Applications', slug: 'view-applications' },
      { id: 'accept-agreement', label: 'Accept Agreement', slug: 'accept-agreement' },
      { id: 'submit-work', label: 'Submit Work', slug: 'submit-work' },
      { id: 'earnings', label: 'Earnings', slug: 'earnings' },
      { id: 'withdraw-money', label: 'Withdraw Money', slug: 'withdraw-money' },
    ],
  },
  {
    id: 'messaging',
    label: 'Messaging',
    icon: '💬',
    color: '#C4963A',
    items: [
      { id: 'start-conversation', label: 'Start Conversation', slug: 'start-conversation' },
      { id: 'e2e-encryption', label: 'End-to-End Encryption', slug: 'e2e-encryption' },
      { id: 'send-images', label: 'Send Images', slug: 'send-images' },
      { id: 'file-sharing', label: 'File Sharing', slug: 'file-sharing' },
      { id: 'safety-rules', label: 'Safety Rules', slug: 'safety-rules' },
    ],
  },
  {
    id: 'wallet-payments',
    label: 'Wallet & Payments',
    icon: '💰',
    color: '#2D8B75',
    items: [
      { id: 'wallet-overview', label: 'Wallet Overview', slug: 'wallet-overview' },
      { id: 'add-money', label: 'Add Money', slug: 'add-money' },
      { id: 'payment-gateway', label: 'Payment Gateway', slug: 'payment-gateway' },
      { id: 'withdraw-funds', label: 'Withdraw Funds', slug: 'withdraw-funds' },
      { id: 'sticks', label: 'Sticks', slug: 'sticks' },
      { id: 'purchase-sticks', label: 'Purchase Sticks', slug: 'purchase-sticks' },
    ],
  },
  {
    id: 'campaign-lifecycle',
    label: 'Campaign Lifecycle',
    icon: '🔄',
    color: '#4A8FD4',
    items: [
      { id: 'campaign-workflow', label: 'Campaign Workflow', slug: 'campaign-workflow' },
      { id: 'application-workflow', label: 'Application Workflow', slug: 'application-workflow' },
      { id: 'agreement-workflow', label: 'Agreement Workflow', slug: 'agreement-workflow' },
      { id: 'submission-workflow', label: 'Submission Workflow', slug: 'submission-workflow' },
      { id: 'payment-workflow', label: 'Payment Workflow', slug: 'payment-workflow' },
    ],
  },
  {
    id: 'account-management',
    label: 'Account Management',
    icon: '👤',
    color: '#E8734A',
    items: [
      { id: 'edit-profile', label: 'Edit Profile', slug: 'edit-profile' },
      { id: 'change-password', label: 'Change Password', slug: 'change-password' },
      { id: 'google-login', label: 'Google Login', slug: 'google-login' },
      { id: 'apple-login', label: 'Apple Login', slug: 'apple-login' },
      { id: 'notifications', label: 'Notifications', slug: 'notifications' },
      { id: 'delete-account', label: 'Delete Account', slug: 'delete-account' },
    ],
  },
  {
    id: 'security',
    label: 'Security',
    icon: '🔒',
    color: '#C4963A',
    items: [
      { id: 'otp-verification', label: 'OTP Verification', slug: 'otp-verification' },
      { id: 'privacy', label: 'Privacy', slug: 'privacy' },
    ],
  },
  {
    id: 'troubleshooting',
    label: 'Troubleshooting',
    icon: '🔧',
    color: '#E8734A',
    items: [
      { id: 'common-errors', label: 'Common Errors', slug: 'common-errors' },
      { id: 'payment-issues', label: 'Payment Issues', slug: 'payment-issues' },
      { id: 'otp-issues', label: 'OTP Issues', slug: 'otp-issues' },
      { id: 'login-problems', label: 'Login Problems', slug: 'login-problems' },
      { id: 'upload-problems', label: 'Upload Problems', slug: 'upload-problems' },
      { id: 'faq', label: 'FAQ', slug: 'faq' },
    ],
  },
];

export const ALL_DOCS = DOC_SECTIONS.flatMap(s => s.items.map(i => ({ ...i, section: s.id, sectionLabel: s.label })));

export function findDocBySlug(slug) {
  for (const section of DOC_SECTIONS) {
    for (let i = 0; i < section.items.length; i++) {
      if (section.items[i].slug === slug) {
        return {
          doc: section.items[i],
          section,
          prev: i > 0 ? section.items[i - 1] : null,
          next: i < section.items.length - 1 ? section.items[i + 1] : null,
        };
      }
    }
  }
  return null;
}
