'use client';
import Link from 'next/link';
import { H1, H2, Steps, Callout, CompareTable, EmojiIcon } from './DocPrimitives';
import DocRow from './DocRow';

export default function ContentBrandOwnerPages({ slug }) {
  switch (slug) {
    case 'brand-profile':
      return <BrandProfile />;
    case 'wallet-setup':
      return <WalletSetup />;
    case 'add-bank':
      return <AddBank />;
    case 'buy-balance':
      return <BuyBalance />;
    case 'create-campaign':
      return <CreateCampaign />;
    case 'manage-campaign':
      return <ManageCampaign />;
    case 'view-applicants':
      return <ViewApplicants />;
    case 'accept-influencer':
      return <AcceptInfluencer />;
    case 'generate-agreement':
      return <GenerateAgreement />;
    case 'release-payment':
      return <ReleasePayment />;
    case 'campaign-analytics':
      return <CampaignAnalytics />;
    case 'change-password':
      return <ChangePassword />;
    case 'notifications':
      return <Notifications />;
    default:
      return (
        <div>
          <H1>Brand Guide Page</H1>
          <p>Topic content coming soon.</p>
        </div>
      );
  }
}

function BrandProfile() {
  return (
    <>
      <H1 id="brand-profile">Creating Brand Profile</H1>
      <p className="doc-lead">
        Your Brand Profile represents your business on SpreadB. Influencers view your profile before deciding whether to apply to your campaigns.
      </p>

      <DocRow
        src="/images/media__1783341424008.jpg"
        alt="SpreadB Brand Owner Account Setup"
        caption="Creating a Brand Owner account on the SpreadB platform"
        imageRight={false}
      >
        <H2 id="overview" style={{ marginTop: 0 }}>Overview & Prerequisites</H2>
        <p>
          A complete and professional profile helps build trust and improves campaign applications. Influencers are more likely to apply to campaigns from brands that have verified profiles with complete descriptions and clear logos.
        </p>
        <p>Before creating your profile, ensure you have:</p>
        <ul className="doc-list">
          <li>Created a SpreadB account</li>
          <li>Verified your email address</li>
          <li>Logged into your Brand Owner dashboard</li>
        </ul>
      </DocRow>

      <DocRow
        src="/images/media__1783339917159.jpg"
        alt="SpreadB Brand Profile Screen"
        caption="Brand profile overview showcasing campaigns, active collabs, rating, and quick actions"
        imageRight={true}
      >
        <H2 id="step-1-company-information" style={{ marginTop: 0 }}>Step 1 — Company Information</H2>
        <p>Provide your basic business details. Required information includes:</p>
        <ul className="doc-list" style={{ marginBottom: '1.5rem' }}>
          <li>Company Name</li>
          <li>Brand Name</li>
          <li>Business Email</li>
          <li>Contact Number</li>
          <li>Owner Name</li>
        </ul>

        <H2 id="step-2-company-branding">Step 2 — Company Branding</H2>
        <p>Upload high-quality branding assets to stand out:</p>
        <ul className="doc-list" style={{ marginBottom: '1.5rem' }}>
          <li>Company Logo (Square format, PNG/JPG)</li>
          <li>Cover Image (16:9 ratio banner)</li>
          <li>Brand Description (Pitch your company mission and target audience)</li>
          <li>Website URL and Industry Category</li>
        </ul>

        <H2 id="step-3-business-details">Step 3 — Business Details</H2>
        <p>Complete your formal business registration information:</p>
        <ul className="doc-list" style={{ marginBottom: '1.5rem' }}>
          <li>GST Number (Optional but highly recommended)</li>
          <li>Business Registration document upload</li>
          <li>PAN Number (Optional)</li>
          <li>Company Registered Address details</li>
        </ul>

        <H2 id="step-4-social-presence">Step 4 — Social Presence</H2>
        <p>Add links to your official social media pages to demonstrate brand authority:</p>
        <ul className="doc-list" style={{ marginBottom: '1.5rem' }}>
          <li>Instagram, Facebook, LinkedIn, YouTube, X (Twitter)</li>
        </ul>

        <H2 id="step-5-verification">Step 5 — Verification</H2>
        <p>Upload supporting business documents to verify your business and increase influencer trust:</p>
        <ul className="doc-list" style={{ marginBottom: '1.5rem' }}>
          <li>Business Registration Certificate</li>
          <li>GST Certificate</li>
          <li>PAN Card or Owner Identity Verification docs</li>
        </ul>
      </DocRow>

      <H2 id="tips">Tips</H2>
      <Callout type="tip" title="Branding Best Practices">
        Use your official square logo instead of text-heavy banners. Write a detailed company description explaining what your product does. Keep contact information updated, and complete every profile section for maximum creator visibility.
      </Callout>
    </>
  );
}

function WalletSetup() {
  return (
    <>
      <H1 id="wallet-setup">Wallet Setup</H1>
      <p className="doc-lead">
        The SpreadB Wallet is used to fund campaigns and pay influencers securely.
      </p>

      <H2 id="overview">Overview</H2>
      <p>
        Every Brand account comes with an integrated wallet. Campaign budgets are securely held in escrow until the deliverables are approved, protecting both brands and creators.
      </p>

      <H2 id="wallet-features">Wallet Features</H2>
      <ul className="doc-list">
        <li><strong>Add Funds:</strong> Recharge using multiple payment options.</li>
        <li><strong>View Balance:</strong> Track available and held escrow balances.</li>
        <li><strong>Transaction History:</strong> Complete ledger of all credits, debits, and holds.</li>
        <li><strong>Campaign Holds:</strong> Secure budget lockups per active campaign.</li>
        <li><strong>Refund Tracking:</strong> Automatic release of unused held funds.</li>
      </ul>

      <H2 id="how-wallet-works">How Wallet Works</H2>
      <Steps steps={[
        { title: 'Add Funds', desc: 'Top up your available wallet balance via the secure payment gateway.' },
        { title: 'Create Campaign', desc: 'Publish campaign; total budget (budget × openings) is held in escrow.' },
        { title: 'Influencer Submits', desc: 'Influencers apply, sign the contract agreement, and upload completed work.' },
        { title: 'Approve & Release', desc: 'Approve the submission to release escrow funds directly to the influencer.' },
      ]} />

      <H2 id="funding-your-wallet">Funding Your Wallet</H2>
      <p>Choose your preferred payment method. Supported options include:</p>
      <ul className="doc-list">
        <li>UPI (PhonePe, GPay, Paytm)</li>
        <li>Credit Card / Debit Card</li>
        <li>Net Banking</li>
        <li>Secure Checkout Gateway</li>
      </ul>

      <H2 id="best-practices">Best Practices</H2>
      <Callout type="success" title="Pre-funding campaigns">
        Always maintain enough wallet balance before creating campaigns. If the balance is insufficient, the campaign creation will be blocked to ensure budget safety.
      </Callout>
    </>
  );
}

function AddBank() {
  return (
    <>
      <H1 id="add-bank">Add Bank Account</H1>
      <p className="doc-lead">
        Your bank account is used for refunds and business payment records on the SpreadB platform.
      </p>

      <DocRow
        src="/images/media__1783423133399.jpg"
        alt="SpreadB Bank Details Form"
        caption="Entering bank details for account verification and transactions in the SpreadB mobile application"
        imageRight={false}
      >
        <H2 id="overview" style={{ marginTop: 0 }}>Overview</H2>
        <p>
          Registering a verified bank account ensures that any campaign refunds or balance withdrawals can be processed directly to your bank account.
        </p>

        <H2 id="required-information">Required Information</H2>
        <p>To register your bank account, you must provide the following fields in the form:</p>
        <ul className="doc-list">
          <li><strong>Account Holder Name:</strong> The full name as registered on your bank account.</li>
          <li><strong>Account Number:</strong> Your unique bank account identifier.</li>
          <li><strong>IFSC Code:</strong> The 11-digit Indian Financial System Code for your branch.</li>
          <li><strong>Bank Name:</strong> The official name of your bank (e.g., HDFC Bank).</li>
          <li><strong>Branch:</strong> The specific location/branch name of your bank.</li>
          <li><strong>Account Type:</strong> Selection between <em>Savings</em> and <em>Current</em> accounts.</li>
        </ul>
      </DocRow>

      <H2 id="verification">Verification</H2>
      <p>
        Once you submit your bank details, the information undergoes a verification process. This typically takes 1–2 business days. You will be notified in-app and via email once your bank account is successfully verified.
      </p>
      <Callout type="info" title="Data Encryption">
        Your banking information is securely encrypted and stored. Double-check all information before saving to prevent transaction failures.
      </Callout>

      <H2 id="tips">Tips</H2>
      <ul className="doc-list" style={{ marginBottom: '1.5rem' }}>
        <li>Use your official registered business bank account.</li>
        <li>Ensure the account holder name matches your profile or business verification records.</li>
        <li>Ensure the IFSC code is correct and matches the specific branch of your account.</li>
      </ul>
    </>
  );
}

function BuyBalance() {
  return (
    <>
      <H1 id="buy-balance">Buy Wallet Balance</H1>
      <p className="doc-lead">
        Before publishing campaigns, your wallet must contain sufficient funds.
      </p>

      <DocRow
        src="/images/media__1783339917087.jpg"
        alt="SpreadB Wallet Add Money Modal"
        caption="Adding funds using standard inputs and integration recharges"
        imageRight={false}
      >
        <H2 id="overview" style={{ marginTop: 0 }}>Overview & Steps</H2>
        <p>
          Recharging your available wallet balance is done via the secure checkout portal integrated into the SpreadB application.
        </p>
        <Steps steps={[
          { title: 'Open Wallet', desc: 'Navigate to the Profile → Wallet section of the app.' },
          { title: 'Click Add Money', desc: 'Tap the Add Money button.' },
          { title: 'Enter Amount', desc: 'Specify the recharge value (minimum ₹100).' },
          { title: 'Select Method', desc: 'Choose UPI, cards, or Netbanking in the checkout overlay.' },
          { title: 'Complete Payment', desc: 'Process the payment securely. Your balance updates instantly.' },
        ]} />
      </DocRow>
    </>
  );
}

function CreateCampaign() {
  return (
    <>
      <H1 id="create-campaign">Create Campaign</H1>
      <p className="doc-lead">
        Campaigns allow you to promote your products or services by collaborating with influencers on SpreadB.
      </p>

      <DocRow
        src="/images/media__1783339888798.jpg"
        alt="SpreadB Post Campaign Step 1"
        caption="Step 1: Inputting basic information (title, description)"
        imageRight={false}
      >
        <H2 id="step-1-campaign-details" style={{ marginTop: 0 }}>Step 1 — Campaign Details</H2>
        <p>Provide basic description parameters:</p>
        <ul className="doc-list">
          <li><strong>Campaign Title:</strong> Descriptive name.</li>
          <li><strong>Description:</strong> Brief overview of the product and expectations.</li>
        </ul>
      </DocRow>

      <DocRow
        src="/images/media__1783339888865.jpg"
        alt="SpreadB Post Campaign Step 2"
        caption="Step 2: Selecting campaign categories and target location parameters"
        imageRight={true}
      >
        <H2 id="step-2-influencer-requirements" style={{ marginTop: 0 }}>Step 2 — Categories & Locations</H2>
        <p>Target your audience categories precisely:</p>
        <ul className="doc-list">
          <li>Category tag match (Fashion, Beauty, Tech, Food, etc.)</li>
          <li>Campaign Location (Auto Fetch location coordinates or Manual Set)</li>
        </ul>
      </DocRow>

      <DocRow
        src="/images/media__1783339888803.jpg"
        alt="SpreadB Post Campaign Step 3"
        caption="Step 3: Setting influencer budget, openings, duration, and Sticks"
        imageRight={false}
      >
        <H2 id="step-3-deliverables" style={{ marginTop: 0 }}>Step 3 — Budget & Requirements</H2>
        <p>Set budget details and application criteria:</p>
        <ul className="doc-list">
          <li><strong>Budget per Influencer:</strong> Fixed fee in INR.</li>
          <li><strong>Number of Openings:</strong> Maximum spots for creators.</li>
          <li><strong>Required Sticks:</strong> Application token threshold (costs for applying).</li>
        </ul>
      </DocRow>

      <DocRow
        src="/images/media__1783339888860.jpg"
        alt="SpreadB Post Campaign Step 4"
        caption="Step 4: Reviewing campaign summary and setting deadline"
        imageRight={true}
      >
        <H2 id="step-5-publish" style={{ marginTop: 0 }}>Step 4 & 5 — Deadline, Review & Publish</H2>
        <p>Set campaign deadline dates and inspect details:</p>
        <ul className="doc-list" style={{ marginBottom: '1rem' }}>
          <li><strong>Application Deadline:</strong> Campaigns auto-close on target date.</li>
          <li><strong>Campaign Summary:</strong> Check parameters before deploying budget.</li>
        </ul>
        <p>
          Tap <strong>Post Campaign</strong> to finalize. Escrow budget locks immediately.
        </p>
      </DocRow>
    </>
  );
}

function ManageCampaign() {
  return (
    <>
      <H1 id="manage-campaign">Manage Campaign</H1>
      <p className="doc-lead">
        After publishing, you can monitor and manage campaign progress from your dashboard.
      </p>

      <DocRow
        src="/images/media__1783339917068.jpg"
        alt="SpreadB Brand Home Active Campaigns Screen"
        caption="Brand dashboard feed displaying active campaigns, budgets, and balance"
        imageRight={false}
      >
        <H2 id="overview" style={{ marginTop: 0 }}>Overview & Dashboard</H2>
        <p>
          Keep your campaigns organized and active by making modifications directly within the mobile application.
        </p>
        <p>Use the Campaign dashboard to monitor:</p>
        <ul className="doc-list">
          <li>Total and remaining budget</li>
          <li>Number of applicants and accepted influencers</li>
          <li>Completion status of active collaborations</li>
        </ul>
      </DocRow>

      <H2 id="available-actions">Available Actions</H2>
      <ul className="doc-list" style={{ marginBottom: '1.5rem' }}>
        <li><strong>Edit Campaign:</strong> Modify description, brief, assets, or criteria.</li>
        <li><strong>Pause Campaign:</strong> Temporarily stop accepting new applications.</li>
        <li><strong>Resume Campaign:</strong> Restart receiving applications.</li>
        <li><strong>Extend Campaign:</strong> Push the end date to allow more applicants.</li>
        <li><strong>Close Campaign:</strong> Stop the campaign and refund remaining held budget.</li>
      </ul>
    </>
  );
}

function ViewApplicants() {
  return (
    <>
      <H1 id="view-applicants">View Applicants</H1>
      <p className="doc-lead">
        After your campaign is published, influencers begin submitting applications to collaborate.
      </p>

      <DocRow
        src="/images/media__1783339917105.jpg"
        alt="SpreadB Proposals List Screen"
        caption="Campaign Proposals feed showing applicant pitch, stats, and actions"
        imageRight={false}
      >
        <H2 id="overview" style={{ marginTop: 0 }}>Overview & Submissions</H2>
        <p>
          Review applications from the Proposals tab. Applicants are sorted automatically to prioritize high-intent creators.
        </p>
        <p>For each applicant, you can analyze:</p>
        <ul className="doc-list">
          <li>Influencer Profile, Bio, and Location</li>
          <li>Social Media Follower counts and Engagement metrics</li>
          <li>Previous collaborations history and pitch message</li>
        </ul>
      </DocRow>

      <H2 id="available-actions">Available Actions</H2>
      <ul className="doc-list" style={{ marginBottom: '1.5rem' }}>
        <li><strong>View Profile:</strong> Inspect full details.</li>
        <li><strong>Shortlist:</strong> Save for final review.</li>
        <li><strong>Reject:</strong> Reject the proposal (refunds influencer application Sticks).</li>
        <li><strong>Approve:</strong> Accept the creator (locks the escrow fee and generates the agreement).</li>
      </ul>

      <H2 id="tips">Tips</H2>
      <Callout type="tip" title="Choose Wisely">
        Review the quality of engagement and matching niche categories rather than looking at follower counts alone. Influencers who spent boost Sticks are highlighted first in your feed.
      </Callout>
    </>
  );
}

function AcceptInfluencer() {
  return (
    <>
      <H1 id="accept-influencer">Accept Influencer</H1>
      <p className="doc-lead">
        Once you have selected the right creator, approve their application to begin the collaboration.
      </p>

      <DocRow
        src="/images/media__1783339917155.jpg"
        alt="SpreadB Chat Conversations List Screen"
        caption="Conversations thread logs enabling workspace sync with approved creators"
        imageRight={false}
      >
        <H2 id="overview" style={{ marginTop: 0 }}>Overview & Messaging</H2>
        <p>
          Accepting an influencer moves the application into the contract agreement phase, initializing chat and document signing.
        </p>
        <p>Next steps will follow this order:</p>
        <Steps steps={[
          { title: 'Approve Creator', desc: 'Tap Approve on the chosen proposal.' },
          { title: 'Agreement Generated', desc: 'SpreadB compiles terms and auto-generates a PDF contract.' },
          { title: 'Collaboration Begins', desc: 'Chat messaging opens between both parties.' },
          { title: 'Notification Sent', desc: 'Influencer is notified to review and sign the agreement.' },
        ]} />
      </DocRow>

      <H2 id="what-happens-next">What Happens Next</H2>
      <ul className="doc-list">
        <li>The campaign collaboration becomes active.</li>
        <li>The influencer gains access to campaign assets and brief.</li>
        <li>Direct, secure messaging is enabled.</li>
      </ul>
    </>
  );
}

function GenerateAgreement() {
  return (
    <>
      <H1 id="generate-agreement">Generate Agreement</H1>
      <p className="doc-lead">
        SpreadB automatically creates a legally structured campaign agreement.
      </p>

      <DocRow
        src="/images/media__1783340058120.jpg"
        alt="SpreadB Agreements List Screen"
        caption="Agreements review panel showing signed and pending campaign contracts"
        imageRight={false}
      >
        <H2 id="overview" style={{ marginTop: 0 }}>Overview & Deliverables</H2>
        <p>
          The digital agreement protects both the brand and the influencer, outlining expectations and pricing terms.
        </p>
        <p>The contract document covers:</p>
        <ul className="doc-list">
          <li><strong>Campaign Name:</strong> Associated promotion campaign.</li>
          <li><strong>Deliverables:</strong> Type of media posts expected.</li>
          <li><strong>Budget:</strong> Agreed fee held in escrow.</li>
          <li><strong>Deadlines:</strong> Submission due dates.</li>
          <li><strong>Payment & Legal Terms:</strong> Standard escrow release rules.</li>
        </ul>
      </DocRow>

      <Callout type="info" title="Required Signatures" style={{ marginTop: '1.5rem', marginBottom: '1.5rem' }}>
        Both parties must digitally accept the agreement via the app before the influencer starts creating or submitting work.
      </Callout>
    </>
  );
}

function ReleasePayment() {
  return (
    <>
      <H1 id="release-payment">Release Payment</H1>
      <p className="doc-lead">
        After approving the final work submission, release the payment to the influencer.
      </p>

      <H2 id="overview">Overview</H2>
      <p>
        SpreadB automatically handles the release of escrow funds, debiting the campaign hold and crediting the influencer wallet.
      </p>

      <H2 id="payment-flow">Payment Flow</H2>
      <Steps steps={[
        { title: 'Wallet hold', desc: 'Campaign budget is held securely in escrow.' },
        { title: 'Work Approved', desc: 'Brand owner clicks Approve on the deliverables.' },
        { title: 'Instant Release', desc: 'Hold balance is debited and transferred immediately.' },
        { title: 'Influencer Credited', desc: 'Influencer receives the INR directly in their wallet.' },
      ]} />
      <Callout type="success" title="Escrow Security">
        Payments are securely processed through the integrated SpreadB wallet system, eliminating the risk of default.
      </Callout>
    </>
  );
}

function CampaignAnalytics() {
  return (
    <>
      <H1 id="campaign-analytics">Campaign Analytics</H1>
      <p className="doc-lead">
        Track campaign performance using detailed analytics and reporting tools.
      </p>

      <H2 id="overview">Overview</H2>
      <p>
        Measure your campaign success, influencer ROI, and engagement rates directly from your analytics console.
      </p>

      <H2 id="metrics-available">Metrics Available</H2>
      <ul className="doc-list">
        <li>Views, Reach, and Impressions</li>
        <li>Likes, Comments, Shares, and Saves</li>
        <li>Click-through rates and Conversions</li>
        <li>Budget utilization ratio and return on investment (ROI)</li>
      </ul>

      <H2 id="reports">Reports</H2>
      <p>Generate and download comprehensive summaries:</p>
      <ul className="doc-list">
        <li>Campaign Performance Reports</li>
        <li>Influencer Engagement Sheets</li>
        <li>Budget & ROI Summaries</li>
      </ul>

      <H2 id="best-practices">Best Practices</H2>
      <Callout type="tip" title="Tuning Strategy">
        Monitor performance metrics regularly. Compare engagement rates among different creators, and use analytics insights to optimize your target criteria for future campaigns.
      </Callout>
    </>
  );
}

function ChangePassword() {
  return (
    <>
      <H1 id="change-password">Change Password</H1>
      <p className="doc-lead">
        Keep your account secure by rotating your password regularly. The app enforces strong password policies.
      </p>

      <DocRow
        src="/images/media__1783340058124.jpg"
        alt="SpreadB Change Password Screen"
        caption="Change Password settings screen in the mobile app"
        imageRight={false}
      >
        <H2 id="overview" style={{ marginTop: 0 }}>Overview & Security</H2>
        <p>
          You can change your password anytime via the Security & Settings tab. In case of lost passwords, use the Reset Password hook on the login screen to send a secure OTP verification email.
        </p>

        <h4 style={{ fontSize: '0.925rem', margin: '1rem 0 0.5rem 0' }}>Steps to Change Password</h4>
        <ol className="doc-list" style={{ paddingLeft: '1.2rem', fontSize: '0.875rem' }}>
          <li>Navigate to Profile → Settings → Change Password.</li>
          <li>Enter your current password to authenticate.</li>
          <li>Type in your new strong password.</li>
          <li>Confirm the new password and click <strong>Update Password</strong>.</li>
        </ol>
      </DocRow>

      <H2 id="recommendations">Security Recommendations</H2>
      <Callout type="warning" title="Password Requirements">
        Passwords must contain a minimum of 8 characters, at least 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special symbol (e.g. @, #, $, %). Avoid reusing recent passwords.
      </Callout>
    </>
  );
}

function Notifications() {
  return (
    <>
      <H1 id="notifications">Notifications Settings</H1>
      <p className="doc-lead">
        SpreadB sends real-time notifications to alert you of new influencer proposals, messages, and budget status updates.
      </p>

      <DocRow
        src="/images/media__1783340058119.jpg"
        alt="SpreadB Notifications Screen"
        caption="Notifications center displaying active applications alerts"
        imageRight={false}
      >
        <H2 id="overview" style={{ marginTop: 0 }}>Overview & Preferences</H2>
        <p>
          The in-app Notification center keeps you up to date on all collaborations milestones. In addition to in-app alerts, the platform delivers system-level push notifications to your mobile device.
        </p>

        <h4 style={{ fontSize: '0.925rem', margin: '1rem 0 0.5rem 0' }}>Notification Types</h4>
        <p style={{ fontSize: '0.875rem' }}>You will receive notification triggers for:</p>
        <ul className="doc-list" style={{ fontSize: '0.875rem' }}>
          <li><strong>New Application:</strong> When a creator applies to your campaign.</li>
          <li><strong>Agreement Signed:</strong> When a shortlisted creator signs the agreement.</li>
          <li><strong>Work Submitted:</strong> When a draft or proof is uploaded for review.</li>
          <li><strong>New Message:</strong> Collaboration chat updates.</li>
        </ul>
      </DocRow>

      <H2 id="managing-settings">Managing Settings</H2>
      <p style={{ marginBottom: '2rem' }}>Configure notifications preferences under Settings → Notification Preferences. You can toggle pushes for emails, chat messages, and campaign updates independently.</p>
    </>
  );
}
