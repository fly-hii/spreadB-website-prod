export const metadata = {
  title: {
    template: '%s — SpreadB Docs',
    default: 'SpreadB Documentation — Influencer Marketing Platform',
  },
  description: 'Complete documentation for SpreadB — guides, API reference, tutorials for brands and influencers.',
  openGraph: {
    title: 'SpreadB Documentation',
    description: 'Complete guides and API reference for the SpreadB influencer marketing platform.',
    siteName: 'SpreadB',
  },
};

export default function DocsRootLayout({ children }) {
  // Docs has its own full-page layout (header + 3-column)
  // The shared Navbar/Footer are hidden via pathname check in their own components
  return children;
}
