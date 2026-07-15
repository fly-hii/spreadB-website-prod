'use client';
import React from 'react';
import Link from 'next/link';
import { DOC_SECTIONS } from '../../docsData';
import { Callout, EmojiIcon } from './DocPrimitives';

const OVERVIEW_MAP = {
  'features': 'Explore the core capabilities of SpreadB. The platform provides a comprehensive suite of features designed to connect brands with creators, protect campaign budgets, and streamline the content submission process.',
  'system-requirements': 'Review the hardware, software, and external services required to install, configure, and operate the SpreadB mobile application and backend server.',
  'download-app': 'Get the latest version of the SpreadB mobile application for your iOS or Android device. Follow these official links to ensure a secure download.',
  'install-android': 'Step-by-step instructions for downloading and running the SpreadB app on Android devices via the Google Play Store or APK package.',
  'install-ios': 'Step-by-step guide to installing the SpreadB mobile app on Apple iOS devices via the App Store, and configuring the required device permissions.',
  'first-login': 'Welcome to the platform! Learn how to perform your first login, verify your credentials, and choose between the Brand Owner and Influencer roles.',
  'verify-email': 'Verification is required to unlock full access. Learn about the secure OTP email verification process and how influencers receive signup sticks.',
  'complete-profile': 'Create an attractive profile to improve matching rates. Learn which fields are required for brands and influencers to get started.',
  'first-campaign': 'A step-by-step walkthrough for Brand Owners to set up their profile, fund their wallet, and launch their first active influencer campaign.',
  'first-application': 'A complete guide for Influencers to discover campaigns, understand Sticks requirements, and submit their first application.',
  'first-payment': 'Learn how funds move securely from the payment gateway into the brand wallet, get held in escrow, and are finally released to the influencer bank account.',
  'dashboard-tour': 'A visual walk through the mobile application dashboard, detailing the layout, navigation tabs, chat rooms, and notification centers.',
  'brand-profile': 'Set up a professional representation of your business on SpreadB. Learn how to configure your company info and build brand credibility.',
  'wallet-setup': 'Initialize your digital wallet to start running campaigns. Learn about secure escrow balances and payment gateway configuration settings.',
  'add-bank': 'Connect your verified bank account (IMPS) to request withdrawals. Follow these steps to configure your holder and routing details securely.',
  'buy-balance': 'Recharge your available brand wallet balance via payment gateway UPI, Netbanking, or Card options to pay accepted creators.',
  'manage-campaign': 'Keep your campaigns organized and up to date. Learn how to pause, edit details, or extend application deadlines in the app.',
  'view-applicants': 'Review influencer applicants sorted by boost sticks. Analyze proposals, social media follower stats, and profile details.',
  'accept-influencer': 'Step-by-step workflow for accepting creators, reserving escrow campaign budgets, and initiating collaboration contracts.',
  'generate-agreement': 'Auto-generate legally binding digital contracts based on campaign specifications, signed electronically by both parties.',
  'release-payment': 'Approve submissions to instantly release escrowed campaign funds directly into the influencer\'s wallet balance.',
  'campaign-analytics': 'Track campaign views, applicant engagement rates, budget utilization ratios, and overall promotion ROI.',
  'influencer-profile': 'Configure your creator profile including niche categories, verified social handles, follower counts, and target location.',
  'verify-account': 'Verify your email to validate your identity and receive your 100 free application signup Sticks.',
  'browse-campaigns': 'Browse campaigns prioritized by your location and category tags. Learn how home feed sorting works.',
  'search-campaigns': 'Use filters to query campaigns by budget, required sticks, city location, and niche categories.',
  'boost-application': 'Spend optional boost Sticks to rank higher in the brand\'s proposal queue and increase acceptance chances.',
  'view-applications': 'Track status of your applications (pending, accepted, rejected, completed) and start chats with brands.',
  'accept-agreement': 'Review and sign contract agreements digitally within the app to officially kick off brand collaborations.',
  'submit-work': 'Submit links, screenshot proofs, and completed deliverables for review directly from the application screen.',
  'earnings': 'Track your earned INR balances, completed campaigns payments history, and pending escrow payouts.',
  'withdraw-money': 'Initiate IMPS bank payouts from your available wallet earnings directly to your verified bank account.',
};

function getTopicOverviewText(slug, label) {
  if (OVERVIEW_MAP[slug]) {
    return OVERVIEW_MAP[slug];
  }
  return `This guide provides a comprehensive overview, installation steps, and operational workflows for ${label.toLowerCase()} within the SpreadB platform. Follow the instructions below to configure and use this feature effectively.`;
}

const DETAILED_SECTIONS_MAP = {
  features: [
    {
      title: "📍 Location & Category Matching",
      desc: "SpreadB connects brand campaigns with nearby creators using precise geographic queries. Influencers see matching campaigns in their active region and niche first, maximizing local relevance."
    },
    {
      title: "🪄 Influencer Application System",
      desc: "Creators submit applications with custom proposals and can spend optional boost Sticks to raise their visibility. This guarantees that only interested and qualified creators apply."
    },
    {
      title: "💬 E2E Encrypted Messaging",
      desc: "Once an application is approved, a private chat room is established. All messages and media sent between brands and influencers are encrypted on-device using AES-256."
    },
    {
      title: "💰 Wallet & Escrow Payments",
      desc: "On campaign creation, the brand's budget is automatically locked in escrow. Influencers are paid immediately into their INR wallet upon campaign submission approval, ensuring complete safety."
    },
    {
      title: "⚡ Sticks Currency",
      desc: "Every influencer receives 100 free Sticks to start applying to campaigns. This prevents spam, drives creator engagement, and protects brand campaign quality."
    },
    {
      title: "📄 Digital Agreement Signing",
      desc: "Before work starts, both parties digitally sign an auto-generated agreement PDF. This legal contract is compiled with system details and stored securely on cloud servers."
    }
  ],
  'system-requirements': [
    {
      title: "📱 Operating System Requirements",
      desc: "The SpreadB mobile app requires iOS 13+ (Apple iPhones) or Android 8+ (Oreo) to support modern location services, local encryption hooks, and push notifications."
    },
    {
      title: "🌐 Network Connection",
      desc: "A stable mobile data or Wi-Fi connection is required to coordinate chat syncs, process payments, and upload media proofs without session timeouts."
    },
    {
      title: "📧 Valid Email Address",
      desc: "You must have access to a valid email account to receive the 6-digit verification OTP during registration and password reset operations."
    },
    {
      title: "🏦 Bank Account Verification",
      desc: "Influencers must configure and verify a standard Indian bank account (Account Number and IFSC code) to request IMPS withdrawals from their wallet."
    }
  ],
  'download-app': [
    {
      title: "🍏 Apple App Store (iOS)",
      desc: "Search for 'SpreadB' on the App Store or tap the official download link on our website to install the iOS build on compatible iPhones."
    },
    {
      title: "🤖 Google Play Store (Android)",
      desc: "Download the Android application package (APK) from the Google Play Store to ensure automated security updates and notification services."
    },
    {
      title: "📦 Storage & OS Version",
      desc: "Ensure your device has at least 150MB of free space and is running iOS 13+ or Android 8+ to support local cache databases."
    }
  ],
  'first-campaign': [
    {
      title: "📝 Step 1: Basic Information",
      desc: "Enter your campaign title and a detailed description outlining your campaign goals, deliverables, and what you are looking for in creators."
    },
    {
      title: "📍 Step 2: Categories & Locations",
      desc: "Select campaign category tags (e.g., Fashion, Beauty, Tech) and specify the campaign location either via auto-fetch or by manual pin setting."
    },
    {
      title: "💰 Step 3: Budget & Requirements",
      desc: "Set the fixed budget per influencer in INR, the number of openings, duration, and the required Sticks threshold for creators to apply."
    },
    {
      title: "📣 Step 4: Deadline & Review",
      desc: "Select the application deadline date and inspect the campaign summary table to ensure all details and budgets are correct."
    },
    {
      title: "🚀 Step 5: Post & Go Live",
      desc: "Tap Post Campaign to finalize creation. A wallet hold will be placed in escrow, and a success message will confirm that your campaign is live."
    }
  ],
  'first-application': [
    {
      title: "🔍 Step 1: Discover Campaigns",
      desc: "Open the Home feed to view campaigns matching your profile categories and target location. Tap any card to review required Sticks and budget."
    },
    {
      title: "🪄 Step 2: Check Sticks Balance",
      desc: "Verify you have enough Sticks to apply. New influencers receive 100 free Sticks. You can purchase more packs if needed."
    },
    {
      title: "📩 Step 3: Submit Application",
      desc: "Tap 'Apply Now', write a brief proposal explaining your fit, and choose if you want to spend extra Boost Sticks to rank higher."
    },
    {
      title: "🔄 Step 4: Wait for Acceptance",
      desc: "Track status in My Applications. If accepted, you will receive a notification prompting you to review and sign the agreement contract."
    }
  ],
  'first-payment': [
    {
      title: "💰 Escrow Hold on Campaign Creation",
      desc: "When a campaign is created, the brand owner's wallet balance (Budget × Openings) is locked in held status. This ensures funds are reserved."
    },
    {
      title: "✅ Signature & Work Submission",
      desc: "Both parties sign the contract. The influencer coordinates deliverables via chat, completes the task, and submits proofs through the app."
    },
    {
      title: "💸 Approval & Immediate Release",
      desc: "The brand owner reviews and approves the submission. On approval, the backend server immediately releases the held funds to the influencer's wallet."
    }
  ],
};

function getDetailedSections(slug, label, points) {
  if (DETAILED_SECTIONS_MAP[slug]) {
    return DETAILED_SECTIONS_MAP[slug];
  }
  return points.map(point => {
    const sep = point.includes(' — ') ? ' — ' : point.includes(' - ') ? ' - ' : ': ';
    const parts = point.split(sep);
    let title = parts[0] || point;
    let desc = parts[1] || `Detailed guidelines and configuration procedures for ${title.toLowerCase()} on the SpreadB platform.`;
    
    if (desc.endsWith('.')) {
      desc = desc.slice(0, -1);
    }
    desc = `${desc}. This process is managed securely by the core system to ensure reliability, performance, and data integrity.`;
    
    return { title, desc };
  });
}

function getDynamicCallout(slug, label) {
  if (slug.includes('error') || slug.includes('issue') || slug.includes('problem')) {
    return {
      type: 'warning',
      title: 'Troubleshooting Advice',
      text: `If you encounter problems with ${label.toLowerCase()}, ensure your device has a stable connection, verify that you are logged into the correct account role, and check the status of relevant services.`
    };
  }
  if (slug.includes('api') || slug.includes('architecture') || slug.includes('jwt')) {
    return {
      type: 'tip',
      title: 'Developer Tip',
      text: `When calling these interfaces or utilizing this architecture, verify your Authorization headers contain the correct Bearer token format and correspond to the active role.`
    };
  }
  return {
    type: 'success',
    title: 'Platform Standard',
    text: `This feature is fully integrated into the SpreadB core mobile app and backend system, requiring no additional setup or third-party configurations.`
  };
}

function renderTitleWithIcon(title) {
  const emojis = ['📍', '🪄', '💬', '💰', '⚡', '📄', '📱', '🌐', '📧', '🏦', '🍏', '🤖', '📦', '🏢', '💳', '📣', '🚀', '🔍', '📩', '🔄', '✅', '💸', '🔑', 'ℹ️', '🌟', '⚙️', '🛠️'];
  const foundEmoji = emojis.find(e => title.startsWith(e));
  if (foundEmoji) {
    let cleanTitle = title.replace(foundEmoji, '').trim();
    if (cleanTitle.startsWith(':')) {
      cleanTitle = cleanTitle.substring(1).trim();
    } else if (cleanTitle.startsWith('—')) {
      cleanTitle = cleanTitle.substring(1).trim();
    } else if (cleanTitle.startsWith('-')) {
      cleanTitle = cleanTitle.substring(1).trim();
    }
    return (
      <>
        <EmojiIcon emoji={foundEmoji} size={18} />
        <span>{cleanTitle}</span>
      </>
    );
  }
  return <span>{title}</span>;
}

function extractEmojiAndTitle(title) {
  const emojis = ['📍', '🪄', '💬', '💰', '⚡', '📄', '📱', '🌐', '📧', '🏦', '🍏', '🤖', '📦', '🏢', '💳', '📣', '🚀', '🔍', '📩', '🔄', '✅', '💸', '🔑', 'ℹ️', '🌟', '⚙️', '🛠️'];
  const foundEmoji = emojis.find(e => title.startsWith(e));
  if (foundEmoji) {
    let cleanTitle = title.replace(foundEmoji, '').trim();
    if (cleanTitle.startsWith(':')) {
      cleanTitle = cleanTitle.substring(1).trim();
    } else if (cleanTitle.startsWith('—')) {
      cleanTitle = cleanTitle.substring(1).trim();
    } else if (cleanTitle.startsWith('-')) {
      cleanTitle = cleanTitle.substring(1).trim();
    }
    return { emoji: foundEmoji, title: cleanTitle };
  }
  return { emoji: null, title };
}

const SLUG_STEP_IMAGES_MAP = {
  'first-campaign': [
    {
      src: '/images/media__1783405392018.jpg',
      alt: 'Post Campaign Step 1 - Basic Information',
      caption: 'Step 1: Fill out basic campaign information (title, description)'
    },
    {
      src: '/images/media__1783405397588.jpg',
      alt: 'Post Campaign Step 2 - Categories & Locations',
      caption: 'Step 2: Choose campaign categories and set target location'
    },
    {
      src: '/images/media__1783405405084.jpg',
      alt: 'Post Campaign Step 3 - Budget & Requirements',
      caption: 'Step 3: Set influencer budget, openings, duration, and Sticks'
    },
    {
      src: '/images/media__1783405411141.jpg',
      alt: 'Post Campaign Step 4 - Deadline & Review',
      caption: 'Step 4: Set application deadline and review summary'
    },
    {
      src: '/images/media__1783405414308.jpg',
      alt: 'Post Campaign Step 5 - Campaign Success',
      caption: 'Step 5: Post campaign to place budget in escrow and go live'
    }
  ],
  'first-application': [
    {
      src: '/images/media__1783338961132.jpg',
      alt: 'Discover Campaigns Feed',
      caption: 'Step 1: Browse active brand campaigns matching your location and niche'
    },
    {
      src: '/images/media__1783339078127.jpg',
      alt: 'Verify Sticks and Budget',
      caption: 'Step 2: Review campaign guidelines and check your Sticks balance'
    },
    {
      src: '/images/media__1783339078134.jpg',
      alt: 'Submit Proposal Application',
      caption: 'Step 3: Apply now by writing a proposal and allocating boost sticks'
    },
    {
      src: '/images/media__1783339078151.jpg',
      alt: 'Track Application Status',
      caption: 'Step 4: Monitor your application status in My Applications and start chatting'
    }
  ],
  'first-payment': [
    {
      src: '/images/media__1783339078192.jpg',
      alt: 'Escrow Hold',
      caption: 'Step 1: Brand adds funds via their wallet which are held securely on campaign creation'
    },
    {
      src: '/images/media__1783339917087.jpg',
      alt: 'Earn Wallet Balance',
      caption: 'Step 2: Creators earn payment upon having their submitted deliverables approved'
    },
    {
      src: '/images/media__1783338961168.jpg',
      alt: 'Withdraw Funds Bank Details',
      caption: 'Step 3: Connect and verify bank details (IMPS) to withdraw funds'
    },
    {
      src: '/images/media__1783338741671.jpg',
      alt: 'Transaction History ledger',
      caption: 'Step 4: Keep track of all transaction records and details directly in the app'
    }
  ],
  'verify-email': [
    {
      src: '/images/media__1783406213140.jpg',
      alt: 'Check your email OTP screen',
      caption: 'Email verification screen with 6-digit OTP code entry in the SpreadB mobile application'
    }
  ]
};

export default function ContentGeneric({ slug = '' }) {
  let found = null;
  let section = null;
  for (const s of DOC_SECTIONS) {
    const doc = s.items.find(i => i.slug === slug);
    if (doc) { found = doc; section = s; break; }
  }

  if (!found || !section) {
    return (
      <div className="doc-generic-empty">
        <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
          <EmojiIcon emoji="📄" size={48} />
        </span>
        <h2>Documentation Coming Soon</h2>
        <p>This page is being written. Check back soon!</p>
      </div>
    );
  }

  const points = getTopicPoints(slug, found.label);
  const stepImages = SLUG_STEP_IMAGES_MAP[slug];

  return (
    <>
      <h1 className="doc-h1">{found.label}</h1>
      <p className="doc-lead" style={{ marginBottom: '1.5rem' }}>
        {getTopicOverviewText(slug, found.label)}
      </p>

      <h2 className="doc-h2" style={{ marginTop: '2.5rem', marginBottom: '1rem' }}>Detailed Guide & How it Works</h2>
      <div className="doc-detailed-sections" style={{ marginBottom: '2.5rem' }}>
        {getDetailedSections(slug, found.label, points).map((sec, i) => {
          const extracted = extractEmojiAndTitle(sec.title);
          const hasImage = !!(stepImages && stepImages[i]);

          return (
            <div
              key={i}
              className={`doc-detailed-section ${hasImage ? 'doc-detailed-section-row' : ''}`}
              style={{
                marginBottom: '1.25rem',
                cursor: 'default',
                padding: '1.25rem',
                borderRadius: '12px',
                border: '1px solid rgba(226, 232, 240, 0.05)',
                background: 'rgba(255, 255, 255, 0.01)',
                transition: 'all 0.2s ease',
                userSelect: 'none'
              }}
            >
              {hasImage && (
                <div className="doc-content-row-image" style={{ flex: '0 0 200px', margin: 0 }}>
                  <img
                    src={stepImages[i].src}
                    alt={stepImages[i].alt}
                    style={{
                      width: '100%',
                      borderRadius: '12px',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                      border: '1px solid var(--doc-border, rgba(226, 232, 240, 0.15))',
                      display: 'block'
                    }}
                  />
                  {stepImages[i].caption && (
                    <span style={{
                      fontSize: '0.8rem',
                      color: 'var(--doc-text-2)',
                      fontStyle: 'italic',
                      display: 'block',
                      marginTop: '0.5rem',
                      textAlign: 'center'
                    }}>
                      {stepImages[i].caption}
                    </span>
                  )}
                </div>
              )}

              <div style={{ flex: 1 }}>
                <h3 className="doc-h3" style={{
                  fontSize: '1.15rem',
                  fontWeight: '600',
                  color: 'var(--doc-text-1)',
                  marginTop: 0,
                  marginBottom: '0.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  transition: 'all 0.2s ease'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'rgba(232, 115, 74, 0.08)',
                    border: '1px solid rgba(232, 115, 74, 0.25)',
                    color: 'var(--doc-primary, #E8734A)',
                    transition: 'all 0.2s ease',
                    flexShrink: 0,
                    boxShadow: '0 2px 8px rgba(232, 115, 74, 0.05)'
                  }}>
                    {extracted.emoji ? (
                      <EmojiIcon emoji={extracted.emoji} size={18} style={{ color: 'var(--doc-primary, #E8734A)' }} />
                    ) : (
                      <span style={{ fontSize: '0.95rem', fontWeight: 'bold' }}>{i + 1}</span>
                    )}
                  </div>
                  <span>{extracted.title}</span>
                </h3>
                <p style={{
                  color: 'var(--doc-text-2)',
                  lineHeight: '1.6',
                  fontSize: '0.95rem',
                  margin: 0,
                  paddingLeft: '48px',
                  transition: 'all 0.2s ease'
                }}>
                  {sec.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

    </>
  );
}

function getTopicPoints(slug, label) {
  const map = {
    'features': ['Campaign discovery and matching by location & category', 'Influencer application system with Sticks', 'Real-time messaging with E2E encryption', 'Wallet and payment processing', 'Sticks virtual currency system', 'Digital agreement management with PDF generation', 'Work submission and review flow', 'Push notifications'],
    'system-requirements': ['iOS 13+ or Android 8+ for the mobile app', 'Stable internet connection required', 'Valid email address for OTP verification', 'Bank account for withdrawals (influencers)', 'Supported payment method (brands)'],
    'download-app': ['App Store (iOS) download link', 'Google Play (Android) download link', 'Minimum OS requirements', 'App size and storage requirements'],
    'install-android': ['Google Play Store step-by-step installation', 'Required Android permissions', 'Background notification setup', 'Troubleshooting Android install issues'],
    'install-ios': ['App Store step-by-step installation', 'iOS permissions setup (notifications, camera, photos)', 'Face ID / Touch ID for app security', 'Troubleshooting iOS install issues'],
    'first-login': ['Email and password login flow', 'OTP verification (MFA) after login', 'Google Sign-In option', 'Apple Sign-In option', 'Forgot password flow'],
    'verify-email': ['OTP delivery timeline (< 1 minute)', 'Resend OTP procedure', 'OTP expiry window (5 minutes)', 'What happens on successful verification (100 free Sticks)'],
    'complete-profile': ['Influencer profile fields: categories, social media, bio, location', 'Brand Owner profile fields: brand name, industry, description', 'Profile photo upload', 'Social media handles and follower counts'],
    'brand-intro': ['Overview of all Brand Owner features', 'Campaign creation and lifecycle management', 'Influencer discovery and acceptance', 'Payment and wallet workflow', 'Analytics and performance tracking'],
    'brand-profile': ['Required fields: brand name, industry, description', 'Optional fields: website, social media links, logo', 'Profile completeness required before creating campaigns', 'Verification badge system'],
    'wallet-setup': ['Automatic wallet creation on account setup', 'Understanding balance types (available, held)', 'Adding initial balance', 'Wallet security and transaction history'],
    'add-bank': ['Required bank account details (account number, IFSC, holder name)', 'OTP verification for bank account', 'IFSC code lookup and validation', 'Bank account verification process'],
    'buy-balance': ['Checkout flow for wallet top-up', 'Supported payment methods (UPI, cards, netbanking)', 'Minimum top-up: ₹100', 'Payment confirmation and wallet credit timing'],
    'manage-campaign': ['Edit campaign title, description, categories, locations', 'Close or pause a campaign', 'View campaign analytics (views, applications)', 'Adjust deadline and openings'],
    'view-applicants': ['Applicant list sorted by boost sticks (highest first)', 'View influencer profile and social media stats', 'Application notes and proposals from influencers', 'Accept or reject individual applicants'],
    'accept-influencer': ['Step-by-step acceptance flow', 'Automatic agreement PDF generation on acceptance', 'Push notification sent to influencer', 'Opening count decremented automatically'],
    'generate-agreement': ['Auto-generated PDF agreement content', 'Agreement terms and conditions', 'Digital signature collection from both parties', 'Agreement stored securely'],
    'release-payment': ['Payment transfer mechanics', 'Held funds released from brand wallet', 'Instant credit to influencer wallet', 'Transaction records for both parties'],
    'campaign-analytics': ['View count tracking on campaign detail page', 'Total application count', 'Acceptance and rejection rates', 'Budget utilization tracking'],
    'influencer-intro': ['Overview of all Influencer features', 'Campaign discovery by location, category, and recommendation', 'Application management with status tracking', 'Earnings, wallet, and bank withdrawal'],
    'influencer-profile': ['Categories selection (matching algorithm)', 'Social media handles: Instagram, YouTube, Twitter', 'Follower counts for each platform', 'Bio, about section, profile photo'],
    'verify-account': ['Email OTP verification step-by-step', 'Welcome bonus: 100 free Sticks on verification', 'Profile setup prompt after verification', 'Account status indicators in the app'],
    'browse-campaigns': ['Home feed algorithm: location + category matching', 'Distance-based sorting with GPS', 'Category filter chips (multi-select)', 'Sort modes: Recommended, Latest, Popular'],
    'search-campaigns': ['Search by campaign title or brand name', 'Filter by category (single or multiple)', 'Filter by location (city or region)', 'Filter by budget range (min/max)'],
    'boost-application': ['How boost sticks increase your ranking', 'Applicant list sorted by boost amount (desc)', 'Optimal boost strategy for competitive campaigns', 'Boost sticks spend planning and ROI'],
    'view-applications': ['All Applications tab with count', 'Status filter tabs: All, Pending, Accepted, Rejected', 'Application detail with brand info', 'Chat with brand directly from application card'],
    'accept-agreement': ['Receiving agreement notification', 'Reviewing the PDF agreement content', 'Digital signing via the app', 'Post-signature next steps: submit work'],
    'submit-work': ['Work submission form fields', 'Upload proof screenshots (images)', 'Add post/content links', 'Resubmission after revision request'],
    'earnings': ['How earnings are calculated (budget per opening)', 'Wallet credit on brand approval', 'Earnings history and transaction breakdown', 'Cumulative total earned display'],
    'withdraw-money': ['Bank account details required and verified first', 'Withdrawal request flow in the app', 'Processing time: 1-3 business days via IMPS', 'Minimum withdrawal amount (₹1)'],
    'start-conversation': ['Starting a chat from a campaign detail page', 'Starting a chat from an accepted application', 'Finding existing conversations in Messages tab', 'Conversation creation prevents duplicates'],
    'send-images': ['Tap the image icon in chat to send photos', 'Supported formats: JPEG, PNG, WEBP', 'Image preview before sending', 'Tap to view full-screen in chat'],
    'file-sharing': ['Supported file types: PDF, DOC, XLS, images', 'File size limits per message', 'File download on recipient device', 'Document preview in chat'],
    'safety-rules': ['Phone number sharing is blocked automatically', 'Email address sharing is blocked automatically', 'How to report inappropriate messages', 'Account blocking feature'],
    'add-money': ['Payment order creation (POST /api/payment/order)', 'Payment verification with signature check', 'Secure payment token to prevent tampering', 'Instant wallet credit after verification'],
    'payment-gateway': ['Payment gateway integration in mobile app', 'Order creation → payment → signature verification', 'Payment token encryption (AES) for security', 'Webhook handling for async events'],
    'withdraw-funds': ['IMPS bank transfer integration', 'Bank transfer via IMPS mode', 'Test mode fallback when payment gateway not configured', 'Payout status webhook handling'],
    'transactions': ['Transaction types: credit, debit, hold, release, transfer', 'Tap any transaction for full details', 'Related campaign shown in transaction detail', 'Sticks transactions shown separately with 🪄 icon'],
    'purchase-sticks': ['Available Sticks packs and pricing tiers', 'Payment gateway checkout for Sticks purchase', 'Sticks credited instantly to account', 'Sticks purchase history in wallet screen'],
    'application-workflow': ['Application status flow: pending → accepted/rejected', 'Sticks deducted immediately on application', 'Notification to brand on new application', 'Brand sees applicants sorted by boost sticks'],
    'agreement-workflow': ['Agreement auto-generated on brand acceptance', 'Both parties must sign before work begins', 'PDF stored securely', 'Agreement accessible from My Applications screen'],
    'submission-workflow': ['Influencer submits via SubmitWork screen', 'File upload securely via backend', 'Brand reviews in their campaign detail screen', 'Revision loop supported (multiple submissions)'],
    'payment-workflow': ['Trigger: brand approves submission', 'Brand held balance → deducted', 'Influencer wallet ← credited', 'Both receive push notifications and transaction records'],
    'edit-profile': ['Update categories, bio, social media handles', 'Change profile photo (camera or gallery)', 'Update brand name, description, industry', 'Changes reflected immediately in campaigns'],
    'change-password': ['Current password verification required', 'New password must meet strength requirements', 'Real-time strength validation', 'Success notification and automatic re-login not required'],
    'google-login': ['Google OAuth 2.0 mobile flow', 'Account linking: existing email + Google', 'New account creation via Google (no password needed)', 'JWT token issued after successful Google auth'],
    'apple-login': ['Apple Sign In identity token flow', 'Apple identity token verified server-side', 'Email relay (privaterelay.appleid.com) handled', 'Persistent login across app reinstalls'],
    'notifications': ['Campaign notifications: new match, status changes', 'Payment notifications: wallet credited/debited', 'Message notifications: new chat messages', 'System notifications: announcements, bonuses'],
    'delete-account': ['Permanent deletion — cannot be undone', 'Influencer: profile, applications deleted', 'Brand Owner: campaigns, applications deleted', 'Wallet balance note: withdraw before deleting'],
    'authentication': ['Secure login session token with 7-day expiry', 'Payload: email, role', 'Secure session persistence on mobile', 'Auto-logout on local token expiry'],
    'otp-verification': ['OTP generated secure 6-digit code', 'Hashed securely before storage (never stored plain)', 'OTP expiry: 5 minutes', 'Rate limiting on resend endpoint'],
    'jwt-sessions': ['Secure token structure', 'Expiry check done locally before server request', 'In-memory token cache for fast requests', 'Session timeout triggers automatic logout'],
    'data-encryption': ['Passwords: hashed securely with salt', 'Messages: encrypted end-to-end', 'Payment details: custom payload encryption', 'OTPs: hashed before storage'],
    'privacy': ['Data collected: name, email, role, profile info', 'Data not sold to third parties', 'User can delete all data via Delete Account', 'Refer to Privacy Policy page for complete details'],
    'user-apis': ['GET /api/auth/me — get current user', 'POST /api/auth/push-token — update FCM token', 'DELETE /api/auth/me — delete account', 'POST /api/auth/change-password — change password'],
    'profile-apis': ['GET /api/profile/influencer — get own influencer profile', 'PUT /api/profile/influencer — update influencer profile (multipart)', 'GET /api/profile/brand — get own brand profile', 'PUT /api/profile/brand — update brand profile (multipart)'],
    'promotion-apis': ['POST /api/promotion/create — create campaign (holds wallet funds)', 'GET /api/promotion/browse — list active campaigns', 'GET /api/promotion/:id — get single campaign', 'PUT /api/promotion/:id — update campaign', 'DELETE /api/promotion/:id — delete campaign'],
    'wallet-apis': ['GET /api/wallet/balance — get wallet balance and sticks', 'GET /api/wallet/transactions — transaction history', 'POST /api/wallet/withdraw — request withdrawal', 'POST /api/wallet/bank-details — save bank account'],
    'message-apis': ['GET /api/messages/conversations — all conversations for user', 'GET /api/messages/:conversationId — messages in conversation', 'POST /api/messages/send — send message (text or file)', 'PUT /api/messages/read — mark messages as read'],
    'notification-apis': ['GET /api/notifications — get all notifications', 'GET /api/notifications/counts — unread count badge', 'PUT /api/notifications/mark-read — mark as read', 'DELETE /api/notifications/:id — delete notification'],
    'project-architecture': ['Monorepo with 4 sub-projects (mobile, backend, website, old app)', 'React Native + Expo for mobile (spreadb_mobile)', 'Node.js + Express + MongoDB for backend (spreadb_project)', 'Next.js 16 App Router for website (spreadb_website)'],
    'folder-structure': ['src/api/ — Axios API layer with interceptors', 'src/context/ — AuthContext + DataContext (global state)', 'src/navigation/ — React Navigation (Stack + Bottom Tabs)', 'src/screens/ — All app screens organized by feature', 'src/theme/ — Colors, sizes, shadows system'],
    'database-models': ['User — auth, roles, push tokens', 'InfluencerProfile / BrandOwnerProfile — extended profiles', 'Promotion + Application — campaigns and applications', 'Wallet + Transaction — financial records', 'Message + Conversation — E2E encrypted messaging', 'Agreement — campaign contracts with signatures', 'Notification — push notification records'],
    'controllers': ['auth_controller.js — signup/login/OTP/OAuth/JWT', 'promotion_controller.js — CRUD + browse + search', 'applications_controller.js — apply/accept/reject/agreements', 'message_controller.js — E2EE send/receive/conversations', 'payment_controller.js — payment gateway orders/verify/payouts', 'wallet_controller.js — balance/transactions/bank/sticks'],
    'routes': ['Route files mirror controller names', 'auth_middleware applied to protected routes', 'upload.js middleware on file upload routes', 'Cron routes for Vercel scheduled jobs'],
    'middleware': ['auth_middleware.js — JWT verify → req.user injection', 'upload.js — Multer + AWS S3 config for general uploads', 'uploadSubmissionProofs.js — Submission-specific upload config', 'CORS — allows mobile app origins + local dev IPs'],
    'auth-flow': ['Signup: POST data → hash OTP → save → send email → return 200', 'Verify: check OTP (bcrypt compare) → set isVerified → issue JWT', 'Login: check password → send OTP → verify OTP → issue JWT', 'Google/Apple: verify provider token → find/create user → issue JWT'],
    'deployment': ['Backend on Vercel (serverless functions)', 'MongoDB Atlas (cloud-hosted, M0 free tier or paid)', 'EAS Build for React Native app (Expo Application Services)', 'GitHub Actions CI/CD pipeline (.github/workflows/spreadb.yml)'],
    'environment-vars': ['MONGODB_URI — MongoDB Atlas connection string', 'JWT_SECRET — JWT signing secret (32+ char random string)', 'PAYMENT_KEY_ID + PAYMENT_KEY_SECRET — payment gateway', 'AWS_ACCESS_KEY_ID + AWS_SECRET_ACCESS_KEY + S3_BUCKET — file storage', 'EMAIL_USER + EMAIL_PASS — Gmail SMTP for OTP emails', 'FIREBASE_SERVICE_ACCOUNT — FCM push notifications'],
    'common-errors': ['401 Unauthorized — JWT expired or invalid, re-login required', '400 Insufficient balance — add wallet funds before creating campaign', '400 OTP expired — resend OTP and verify within 5 minutes', '404 Profile not found — complete profile setup first', '500 Server Error — check backend logs on Vercel dashboard'],
    'payment-issues': ['Payment failed at checkout — check card/UPI details and retry', 'Money deducted but wallet not credited — wait 5 mins, contact support with payment ID', 'Withdrawal not received — verify bank details are correct and verified', 'Payment signature mismatch — tampered request, re-initiate payment'],
    'otp-issues': ['OTP not received — check spam folder, ensure correct email entered', 'OTP expired — tap Resend OTP (5-minute window)', 'Invalid OTP — copy-paste from email, ensure no extra spaces', 'Resend limit hit — wait 10 minutes before requesting again'],
    'login-problems': ['Wrong password — use Forgot Password to reset', 'Account not verified — check email for OTP and verify', 'Google login failed — ensure pop-up is allowed, try again', 'Token expired — app will auto-logout, simply re-login'],
    'upload-problems': ['Profile photo upload failed — check internet connection and file size (< 5MB)', 'Submission proof failed — supported: JPEG, PNG, PDF under 10MB', 'File size too large — compress image before upload', 'Network error during upload — retry on stable connection'],
    'dashboard-tour': ['Home screen: SpreadB logo, location picker, greeting, Sticks balance', 'Campaign feed with search bar and category filters', 'Bottom tab bar: Home, Applications/Proposals, Messages, Profile', 'Notification bell with unread count badge'],
    'first-campaign': [
      'Step 1: Fill basic campaign title and description details',
      'Step 2: Select campaign category tags and location parameters',
      'Step 3: Set budget, openings, duration, and required sticks',
      'Step 4: Review campaign details and select application deadline',
      'Step 5: Publish campaign and confirm escrow wallet hold'
    ],
    'first-application': ['Step 1: Open Home, browse the campaign feed', 'Step 2: Check your Sticks balance (need ≥ campaign required sticks)', 'Step 3: Tap Apply, write proposal, confirm sticks spend', 'Step 4: Track status in My Applications tab'],
    'first-payment': ['Brand: Add money via Profile → Wallet → Add Money → Payment Gateway', 'Influencer: Earn by getting work approved by brand', 'Influencer: Go to Wallet → Bank Details → add verified account → Withdraw', 'Both: View transaction history in the Wallet screen'],
  };
  return map[slug] || [`Overview of ${label}`, 'Step-by-step instructions', 'Common use cases', 'Troubleshooting tips', 'Related features and links'];
}
