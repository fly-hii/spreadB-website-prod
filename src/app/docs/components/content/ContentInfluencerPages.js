'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { H1, H2, H3, Steps, Callout, FeatureGrid, CompareTable, EmojiIcon } from './DocPrimitives';
import DocRow from './DocRow';

export default function ContentInfluencerPages({ slug }) {
  switch (slug) {
    case 'influencer-intro':
      return <InfluencerIntro />;
    case 'influencer-profile':
      return <InfluencerProfile />;
    case 'verify-account':
      return <VerifyAccount />;
    case 'browse-campaigns':
      return <BrowseCampaigns />;
    case 'search-campaigns':
      return <SearchCampaigns />;
    case 'apply-campaign':
      return <ApplyCampaign />;
    case 'boost-application':
      return <BoostApplication />;
    case 'view-applications':
      return <ViewApplications />;
    case 'accept-agreement':
      return <AcceptAgreement />;
    case 'submit-work':
      return <SubmitWork />;
    case 'earnings':
      return <Earnings />;
    case 'withdraw-money':
      return <WithdrawMoney />;
    default:
      return (
        <div>
          <H1>Influencer Guide Page</H1>
          <p>Topic content coming soon.</p>
        </div>
      );
  }
}

function InfluencerIntro() {
  const setupItems = [
    'Register Account',
    'Verify Email & Mobile',
    'Upload Profile Photo & Bio',
    'Connect Instagram & YouTube',
    'Submit Aadhaar/PAN KYC',
    'Add Bank Account & UPI ID'
  ];

  const campaignItems = [
    'Upload Media Kit & Portfolio',
    'Apply to First Campaign',
    'Sign Agreement & Chat',
    'Upload Content Draft',
    'Submit Live URLs & Metrics',
    'Withdraw Earned Funds'
  ];

  const [setupChecked, setSetupChecked] = useState({});
  const [campaignChecked, setCampaignChecked] = useState({});

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedSetup = localStorage.getItem('spreadb_influencer_onboarding_setup');
      const savedCampaign = localStorage.getItem('spreadb_influencer_onboarding_campaign');
      if (savedSetup) {
        try { setSetupChecked(JSON.parse(savedSetup)); } catch (e) { console.error(e); }
      }
      if (savedCampaign) {
        try { setCampaignChecked(JSON.parse(savedCampaign)); } catch (e) { console.error(e); }
      }
    }
  }, []);

  const handleToggleSetup = (index) => {
    const nextChecked = { ...setupChecked, [index]: !setupChecked[index] };
    setSetupChecked(nextChecked);
    if (typeof window !== 'undefined') {
      localStorage.setItem('spreadb_influencer_onboarding_setup', JSON.stringify(nextChecked));
    }
  };

  const handleToggleCampaign = (index) => {
    const nextChecked = { ...campaignChecked, [index]: !campaignChecked[index] };
    setCampaignChecked(nextChecked);
    if (typeof window !== 'undefined') {
      localStorage.setItem('spreadb_influencer_onboarding_campaign', JSON.stringify(nextChecked));
    }
  };

  return (
    <>
      <H1 id="influencer-intro">Introduction</H1>
      <p className="doc-lead">
        Welcome to the SpreadB Influencer Guide. This guide will walk you through the key objectives, onboarding steps, and success criteria to become campaign-ready.
      </p>

      <DocRow
        src="/images/media__1783344049889.jpg"
        alt="SpreadB Influencer Onboarding Screen"
        caption="Select 'I'm an Influencer' on the SpreadB onboarding screen"
        imageRight={false}
      >
        <H2 id="module-overview" style={{ marginTop: 0 }}>1. Module Overview</H2>
        <p>
          The Influencer module enables content creators to register, verify their identity, complete their profile, connect social media accounts, discover brand campaigns, collaborate with brands, submit content, track campaign performance, receive payments, and manage their creator profile through a centralized dashboard.
        </p>
      </DocRow>

      <H2 id="objectives">2. Objectives</H2>
      <p>The Influencer module should allow users to:</p>
      <ul className="doc-list">
        <li>Register an influencer account.</li>
        <li>Complete creator profile.</li>
        <li>Verify identity.</li>
        <li>Connect social media accounts.</li>
        <li>Build creator portfolio.</li>
        <li>Discover campaigns.</li>
        <li>Apply for campaigns.</li>
        <li>Communicate with brands.</li>
        <li>Submit campaign content.</li>
        <li>Track campaign analytics.</li>
        <li>Receive campaign payments.</li>
        <li>Manage earnings and profile.</li>
      </ul>

      <H2 id="user-flow">3. User Flow</H2>
      <Steps steps={[
        { title: 'Landing Page',                 desc: 'Visit the SpreadB website or download the mobile app.' },
        { title: 'Register / Login',             desc: 'Create your influencer account or log in to an existing one.' },
        { title: 'Email & Mobile Verification',  desc: 'Authenticate with secure OTP codes sent to your email and phone.' },
        { title: 'Complete Profile',             desc: 'Enter your niche categories, bio, profile photo, and location.' },
        { title: 'Identity Verification (KYC)',  desc: 'Submit PAN card and Aadhaar proof for identity verification.' },
        { title: 'Connect Socials',              desc: 'Link and verify your Instagram and YouTube channel handles.' },
        { title: 'Payment Setup',                desc: 'Add your bank account details for IMPS payouts.' },
        { title: 'Influencer Dashboard',         desc: 'Access your central hub to browse campaigns, track progress, and manage earnings.' },
      ]} />

      <H2 id="success-criteria">4. Success Criteria</H2>
      <p>Your account is considered campaign-ready and fully verified when you fulfill the following criteria:</p>
      <ul className="doc-list">
        <li>Successful signup and email/mobile OTP verification.</li>
        <li>Complete profile info including profile photo, bio, location, and language.</li>
        <li>Approved KYC identity verification status (PAN, Aadhaar).</li>
        <li>Connected and verified Instagram or YouTube channels.</li>
        <li>Configured and verified bank account and UPI details.</li>
      </ul>

      <div style={{ marginTop: '2rem', background: 'var(--doc-bg-card)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--doc-border)' }}>
        <H3 style={{ marginTop: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <EmojiIcon emoji="📋" size={18} /> Influencer Onboarding Checklist
        </H3>
        <p style={{ fontSize: '0.875rem', color: 'var(--doc-text-2)', marginBottom: '1rem' }}>
          Track your setup progress to become campaign-ready:
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
          <div>
            <h5 style={{ margin: '0 0 0.5rem 0', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--doc-text-3)' }}>Setup Phase</h5>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {setupItems.map((item, idx) => {
                const isChecked = !!setupChecked[idx];
                return (
                  <li
                    key={idx}
                    onClick={() => handleToggleSetup(idx)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      cursor: 'pointer',
                      color: isChecked ? 'var(--doc-text-3)' : 'var(--doc-text-1)',
                      textDecoration: isChecked ? 'line-through' : 'none',
                      transition: 'all 0.2s ease',
                      userSelect: 'none'
                    }}
                  >
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '16px',
                      height: '16px',
                      borderRadius: '4px',
                      border: isChecked ? '2px solid var(--doc-accent, #2D8B75)' : '2px solid var(--doc-text-3)',
                      background: isChecked ? 'var(--doc-accent, #2D8B75)' : 'transparent',
                      transition: 'all 0.2s ease',
                      flexShrink: 0
                    }}>
                      {isChecked && (
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                      )}
                    </div>
                    {item}
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <h5 style={{ margin: '0 0 0.5rem 0', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--doc-text-3)' }}>Campaign Phase</h5>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {campaignItems.map((item, idx) => {
                const isChecked = !!campaignChecked[idx];
                return (
                  <li
                    key={idx}
                    onClick={() => handleToggleCampaign(idx)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      cursor: 'pointer',
                      color: isChecked ? 'var(--doc-text-3)' : 'var(--doc-text-1)',
                      textDecoration: isChecked ? 'line-through' : 'none',
                      transition: 'all 0.2s ease',
                      userSelect: 'none'
                    }}
                  >
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '16px',
                      height: '16px',
                      borderRadius: '4px',
                      border: isChecked ? '2px solid var(--doc-accent, #2D8B75)' : '2px solid var(--doc-text-3)',
                      background: isChecked ? 'var(--doc-accent, #2D8B75)' : 'transparent',
                      transition: 'all 0.2s ease',
                      flexShrink: 0
                    }}>
                      {isChecked && (
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                      )}
                    </div>
                    {item}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

function InfluencerProfile() {
  return (
    <>
      <H1 id="influencer-profile">Create Influencer Profile</H1>
      <p className="doc-lead">
        Completing your influencer profile is essential for matching you with campaigns. Brands review this details before accepting applications.
      </p>

      <DocRow
        src="/images/media__1783341284126.jpg"
        alt="SpreadB Influencer Account Setup"
        caption="Creating an account and setting up an Influencer profile"
        imageRight={false}
      >
        <H2 id="overview" style={{ marginTop: 0 }}>Overview & Profile Fields</H2>
        <p>
          Your profile page houses personal bios, content niches, audience demographics, connected handles, and visual portfolios. Complete details ensure higher brand trust.
        </p>

        <h4 style={{ fontSize: '0.925rem', margin: '1rem 0 0.5rem 0' }}>Personal Information</h4>
        <p>Enter the following fields on the Profile Screen:</p>
        <ul className="doc-list" style={{ fontSize: '0.875rem' }}>
          <li><strong>Profile Photo & Cover Image</strong> (Clear portrait shot and backdrop banner)</li>
          <li><strong>Full Name & Username</strong> (Display name and unique system tag)</li>
          <li><strong>Bio</strong> (Brief introduction of your style, content tone, and voice)</li>
          <li><strong>Gender & Date of Birth</strong> (Used for age-gated campaign matching)</li>
          <li><strong>City, State, and Country</strong> (Required for location-based campaigns)</li>
          <li><strong>Languages Known</strong> (Select all spoken languages for campaign targeting)</li>
        </ul>
      </DocRow>

      <H2 id="creator-info">Creator Information</H2>
      <p>Specify creator traits to improve platform matching recommendation algorithms:</p>
      <ul className="doc-list">
        <li><strong>Primary & Secondary Niche</strong> (e.g. Beauty, Technology)</li>
        <li><strong>Content Type</strong> (Reels, Videos, Photos, Stories, Blogs)</li>
        <li><strong>Target Audience Demographics</strong> (Age groups, gender split)</li>
        <li><strong>Collaboration Types</strong> (Paid posts, barter, gifting, affiliate)</li>
        <li><strong>Experience Level</strong> (Years active, professional history)</li>
      </ul>

      <H2 id="categories">Niche Categories</H2>
      <p>SpreadB supports categorization across key creator industries:</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '1.5rem' }}>
        {['Fashion', 'Beauty', 'Food', 'Travel', 'Technology', 'Fitness', 'Gaming', 'Education', 'Lifestyle', 'Finance', 'Entertainment'].map(cat => (
          <span key={cat} style={{ background: 'var(--doc-bg-code)', border: '1px solid var(--doc-border)', color: 'var(--doc-text-1)', padding: '4px 10px', borderRadius: '16px', fontSize: '0.85rem' }}>
            {cat}
          </span>
        ))}
      </div>

      <H2 id="settings">Profile Settings</H2>
      <Callout type="tip" title="Keep Profiles Updated">
        You can update your personal bio, add new categories, connect additional channels, adjust notification preferences, and manage security settings anytime via Profile → Settings.
      </Callout>
    </>
  );
}

function VerifyAccount() {
  return (
    <>
      <H1 id="verify-account">Verify Account</H1>
      <p className="doc-lead">
        SpreadB maintains a secure environment by requiring email, mobile OTP, and official identity verification for all creators.
      </p>

      <H2 id="overview">Overview</H2>
      <p>
        Identity verification helps protect brands from fraudulent accounts and ensures payouts are sent to verified bank entities. All details are stored encrypted.
      </p>

      <H2 id="registration">Registration Fields</H2>
      <p>When signing up, the following validation rules apply:</p>
      <ul className="doc-list">
        <li><strong>Full Name:</strong> Mandatory, minimum 3 and maximum 100 characters.</li>
        <li><strong>Username:</strong> Mandatory, unique, only alphanumeric characters and underscores.</li>
        <li><strong>Email Address:</strong> Unique, valid format; OTP verification is required.</li>
        <li><strong>Mobile Number:</strong> Unique, country codes supported; mobile OTP is required.</li>
        <li><strong>Password:</strong> Minimum 8 characters, containing at least 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character.</li>
      </ul>

      <H2 id="otp-verification">OTP Verification</H2>
      <p>To verify contact info, OTPs are delivered via email and SMS:</p>
      <Steps steps={[
        { title: 'Send OTP', desc: 'A 6-digit code is dispatched immediately upon submitting credentials.' },
        { title: 'Verify OTP', desc: 'Input the code in the app. Expiry window is 5 minutes.' },
        { title: 'Resend & Retry', desc: 'Resend button activates after 60 seconds. A maximum of 3 retries is allowed before lock.' },
      ]} />

      <H2 id="identity-verification">Identity Verification (KYC)</H2>
      <p>To enable payouts, creators must upload official government document proofs:</p>
      <ul className="doc-list">
        <li><strong>National ID:</strong> Aadhaar Card scan (front and back).</li>
        <li><strong>PAN Card:</strong> Required for tax compliance (TDS deductions).</li>
        <li><strong>Other Documents (Optional):</strong> Passport scan or Driving License.</li>
        <li><strong>Selfie Verification:</strong> A real-time face photo matching your ID profile.</li>
      </ul>

      <H2 id="verification-status">Verification Statuses</H2>
      <CompareTable
        headers={['Status', 'Description', 'Action Required']}
        rows={[
          ['Pending', 'Documents not yet submitted.', 'Go to KYC Settings and upload proofs.'],
          ['Under Review', 'Support team is reviewing the documents.', 'No action; checks complete in 24-48 hours.'],
          ['Approved', 'Verification successful. Account fully active.', 'Ready to apply for paid campaigns.'],
          ['Rejected', 'Documents mismatch or unclear upload.', 'Check rejection notes and re-upload proofs.'],
        ]}
      />
    </>
  );
}

function BrowseCampaigns() {
  return (
    <>
      <H1 id="browse-campaigns">Browse Campaigns</H1>
      <p className="doc-lead">
        Discover active brand campaigns that match your demographic profile, location, and social media platforms.
      </p>

      <DocRow
        src="/images/media__1783338961132.jpg"
        alt="SpreadB Active Campaigns Feed"
        caption="Campaign Feed Screen with matching local options"
        imageRight={false}
      >
        <H2 id="overview" style={{ marginTop: 0 }}>Overview & Dashboard Widgets</H2>
        <p>
          The Home Feed lists verified opportunities. Location targeting ensures you see campaigns recruiting creators in your specific city first.
        </p>
        <p>Your main creator dashboard showcases key performance stats at a glance:</p>
        <ul className="doc-list" style={{ fontSize: '0.85rem' }}>
          <li><strong>Profile Completion:</strong> Check remaining steps to hit 100%.</li>
          <li><strong>Available Campaigns:</strong> Total active matches based on profile.</li>
          <li><strong>Active Campaigns:</strong> Campaigns you are currently executing.</li>
          <li><strong>Earning widgets:</strong> Available balance, pending payouts, and total earnings.</li>
          <li><strong>Follower count:</strong> Aggregated social audience size across connected platforms.</li>
        </ul>
      </DocRow>

      <H2 id="discovery-filters">Campaign Discovery Filters</H2>
      <p>Use search filters to locate the perfect collaboration:</p>
      <ul className="doc-list" style={{ marginBottom: '2rem' }}>
        <li><strong>Category:</strong> Filter by Fashion, Travel, Tech, Fitness, Food, etc.</li>
        <li><strong>Platform:</strong> Filter by Instagram or YouTube requirements.</li>
        <li><strong>Budget:</strong> Set minimum and maximum budget ranges.</li>
        <li><strong>Country / Location:</strong> Sort by remote or city-specific events.</li>
        <li><strong>Campaign Type:</strong> Toggle between Paid campaign or Barter/Gift.</li>
      </ul>
    </>
  );
}

function SearchCampaigns() {
  return (
    <>
      <H1 id="search-campaigns">Search Campaigns</H1>
      <p className="doc-lead">
        Search for specific brand promotions and review campaign deliverables, requirements, and media briefs.
      </p>

      <DocRow
        src="/images/media__1783338961150.jpg"
        alt="SpreadB Campaign Details"
        caption="Detailed Campaign parameters and eligible status"
        imageRight={false}
      >
        <H2 id="overview" style={{ marginTop: 0 }}>Overview & Display Parameters</H2>
        <p>
          Use keyword queries to find campaigns from specific brands or search for tags (e.g. &quot;Summer Reels&quot;). Review criteria prior to spending application Sticks.
        </p>
        <p>Selecting any campaign card opens the Campaign Details panel:</p>
        <ul className="doc-list" style={{ fontSize: '0.85rem' }}>
          <li><strong>Campaign Info:</strong> Name, category, target platforms, and brand logo.</li>
          <li><strong>Budget:</strong> Exact compensation payout per influencer opening.</li>
          <li><strong>Deliverables:</strong> Content expected (e.g. 1 Instagram Reel + 1 Story).</li>
          <li><strong>Deadline:</strong> Submission timeline and campaign closing dates.</li>
          <li><strong>Target Audience:</strong> Minimum demographics requested by the brand.</li>
          <li><strong>Detailed Brief:</strong> Content direction, guidelines, mentions, and tags.</li>
        </ul>
      </DocRow>

      <DocRow
        src="/images/media__1783339078127.jpg"
        alt="SpreadB Campaign Requirements & Info"
        caption="Reviewing specific campaign expectations before applying"
        imageRight={true}
      >
        <H2 id="brand-assets" style={{ marginTop: 0 }}>Brand Assets & Requirements</H2>
        <Callout type="info" title="Downloadable Resources" style={{ marginTop: 0 }}>
          Brands upload asset resources such as high-resolution logos, brand guidelines, audio files, and script templates. You can download these directly to your phone storage from the Campaign Details panel.
        </Callout>
        <p style={{ marginTop: '1rem' }}>
          By tapping on the Requirements tab, influencers can verify target age, gender splits, and minimum follower requirements set by the Brand Owner.
        </p>
      </DocRow>
    </>
  );
}

function ApplyCampaign() {
  return (
    <>
      <H1 id="apply-campaign">Apply for Campaign</H1>
      <p className="doc-lead">
        Submit applications to campaigns using your Sticks. Pitch your collaboration plan to stand out.
      </p>

      <DocRow
        src="/images/media__1783338961185.jpg"
        alt="SpreadB Apply Proposal Screen"
        caption="Application modal with pitch field and optional Sticks boost input"
        imageRight={false}
      >
        <H2 id="overview" style={{ marginTop: 0 }}>Overview & Steps</H2>
        <p style={{ marginTop: 0 }}>
          To keep proposals high-quality, SpreadB uses a token credit system called Sticks. Each campaign costs a base amount of Sticks to apply.
        </p>
        <Steps steps={[
          { title: 'Review details', desc: 'Examine deliverables, deadlines, and required Sticks (base 20).' },
          { title: 'Enter Proposal Pitch', desc: 'Write a proposal detailing your content ideas and past campaign highlights.' },
          { title: 'Add Boost (Optional)', desc: 'Include extra boost Sticks to rank higher on the brand owner\'s feed.' },
          { title: 'Submit Proposal', desc: 'Accept campaign terms. Base Sticks are deducted and application is sent.' },
        ]} />
      </DocRow>

      <DocRow
        src="/images/media__1783339078134.jpg"
        alt="SpreadB Application Success Screen"
        caption="Pop-up confirming successful application submission"
        imageRight={true}
      >
        <H2 id="proposal-submission" style={{ marginTop: 0 }}>Submitting Proposals</H2>
        <Callout type="tip" title="Write a Winning Pitch" style={{ marginTop: 0 }}>
          Keep your proposal specific. Mention what style of Reel or video you plan to shoot, and how it aligns with your audience. Highlight your engagement rate.
        </Callout>
        <p style={{ marginTop: '1rem' }}>
          After confirming the proposal submit, the application modal triggers a Success confirmation modal, indicating the proposal has been sent to the Brand Owner list.
        </p>
      </DocRow>
    </>
  );
}

function BoostApplication() {
  return (
    <>
      <H1 id="boost-application">Boost Application</H1>
      <p className="doc-lead">
        Gain an edge by allocating extra Sticks to boost your proposals.
      </p>

      <H2 id="overview">Overview</H2>
      <p>
        Brands receive dozens of applications. By default, applications on the brand owner dashboard are sorted by boost level descending. Higher boost gives you maximum visibility.
      </p>

      <H2 id="boost-mechanics">Boost Application Mechanics</H2>
      <p>
        When applying, you can allocate extra Sticks on top of the base campaign cost. For example, if a campaign requires 20 Sticks, adding 30 Boost Sticks (Total 50) places your proposal above creators who spent only the base 20.
      </p>
      <p>
        This helps serious creators capture brand attention for high-value campaigns. Ensure your profile and portfolio are fully updated before applying.
      </p>

      <H2 id="refund-policy">Sticks Refund Policy</H2>
      <Callout type="success" title="Risk-Free Bidding">
        If a brand rejects your application, or if the campaign is closed or cancelled without acceptances, all allocated application and boost Sticks are immediately refunded back to your balance.
      </Callout>
    </>
  );
}

function ViewApplications() {
  return (
    <>
      <H1 id="view-applications">View Applications</H1>
      <p className="doc-lead">
        Monitor the real-time status of your active proposals and check brand decisions.
      </p>

      <DocRow
        src="/images/media__1783339078151.jpg"
        alt="SpreadB My Applications List"
        caption="Pending and accepted submissions logs overview"
        imageRight={false}
      >
        <H2 id="overview" style={{ marginTop: 0 }}>Overview & Statuses</H2>
        <p style={{ marginTop: 0 }}>
          The &quot;My Applications&quot; tab organizes all historical bids. Updates to proposal statuses trigger push notifications to keep you informed.
        </p>
        <CompareTable
          headers={['Status', 'Meaning', 'Next Action Required']}
          rows={[
            ['Pending', 'Proposal submitted and visible to brand.', 'Wait for brand review.'],
            ['Shortlisted', 'Brand flagged your proposal for final select.', 'Stay alert; approval is likely.'],
            ['Accepted', 'Brand accepted your bid. Contract generated.', 'Go to details and sign the agreement.'],
            ['Rejected', 'Brand declined or campaign filled up.', 'None; Sticks are refunded.'],
          ]}
        />
      </DocRow>

      <DocRow
        src="/images/media__1783339078173.jpg"
        alt="SpreadB Push Notifications Screen"
        caption="Real-time alerts for campaign submission updates"
        imageRight={true}
      >
        <H2 id="notifications" style={{ marginTop: 0 }}>Notifications Alerts</H2>
        <p style={{ marginTop: 0 }}>The app notifies you for key lifecycle triggers:</p>
        <ul className="doc-list">
          <li>Campaign invitations & matches</li>
          <li>Proposal approvals & shortlist statuses</li>
          <li>New chat messages in the collaboration workspace</li>
          <li>Review feedback and revision requests on drafts</li>
          <li>Payment releases and successful bank transfers</li>
        </ul>
      </DocRow>
    </>
  );
}

function AcceptAgreement() {
  return (
    <>
      <H1 id="accept-agreement">Accept Agreement</H1>
      <p className="doc-lead">
        Accepting an agreement creates a binding digital contract before campaign deliverables are started.
      </p>

      <DocRow
        src="/images/media__1783339126270.jpg"
        alt="SpreadB Application Accepted"
        caption="Accepted proposal workspace unlocking digital agreement and chat"
        imageRight={false}
      >
        <H2 id="overview" style={{ marginTop: 0 }}>Overview & Steps</H2>
        <p style={{ marginTop: 0 }}>
          Once accepted, the system compiles campaign specs into a formal PDF agreement. signing the agreement activates the encrypted chat workspace and unlocks project collaborations.
        </p>
        <Steps steps={[
          { title: 'Receive Acceptance', desc: 'App notifies you that your application is approved.' },
          { title: 'Review Agreement', desc: 'Open agreement document, verify deliverables and budgets.' },
          { title: 'Digitally Sign', desc: 'Tap Accept Agreement. Cryptographic keys authenticate the signature.' },
          { title: 'Unlock Workspace', desc: 'E2E encrypted chat opens, and asset briefings are unlocked.' },
        ]} />
      </DocRow>

      <DocRow
        src="/images/media__1783339126246.jpg"
        alt="SpreadB Secured Chat Messages Workspace"
        caption="Secure workspace chat where creators coordinate with Brand Owners"
        imageRight={true}
      >
        <H2 id="agreement-signing" style={{ marginTop: 0 }}>Agreement Signing Flow</H2>
        <p style={{ marginTop: 0 }}>The signing process requires a single tap. The system generates a cryptographic hash capturing device, date, and user details, baking it directly into the PDF hosted on secure cloud storage.</p>
        <p>
          After signature completion, you can launch secure chat messages with the brand directly from the workspace toolbar link.
        </p>
      </DocRow>

      <DocRow
        src="/images/media__1783339126264.jpg"
        alt="SpreadB Digital Signature Screen"
        caption="Reviewing contract terms and signing digitally"
        imageRight={false}
      >
        <H2 id="terms-covered" style={{ marginTop: 0 }}>Agreement Terms Covered</H2>
        <ul className="doc-list" style={{ marginTop: 0 }}>
          <li><strong>Deliverables:</strong> List of Reels, posts, and tagging parameters.</li>
          <li><strong>Compensation:</strong> Budget amount locked in Escrow.</li>
          <li><strong>Timeline:</strong> Target dates for drafts and live uploads.</li>
          <li><strong>IP Rights:</strong> Usage guidelines for intellectual property.</li>
        </ul>
      </DocRow>

      <DocRow
        src="/images/media__1783339126309.jpg"
        alt="SpreadB Signed Successfully Screen"
        caption="Popup confirming agreement has been signed successfully"
        imageRight={true}
      >
        <H2 id="signing-success-heading" style={{ marginTop: 0 }}>Signature Success Status</H2>
        <p style={{ marginTop: 0 }}>
          Once signed, the platform locks the campaign contract in escrow. The Brand Owner wallet budget is frozen until content deliverables are uploaded and accepted.
        </p>
      </DocRow>
    </>
  );
}

function SubmitWork() {
  return (
    <>
      <H1 id="submit-work">Submit Work</H1>
      <p className="doc-lead">
        Submit content drafts and live posts for brand review and validation.
      </p>

      <DocRow
        src="/images/media__1783339126317.jpg"
        alt="SpreadB Submit Work Screen"
        caption="Content submission screen to upload proofs and descriptions"
        imageRight={false}
      >
        <H2 id="overview" style={{ marginTop: 0 }}>Overview & Steps</H2>
        <p style={{ marginTop: 0 }}>
          The content submission workflow coordinates media checks. Uploading screenshots and live links helps brands audit requirements before releasing funds.
        </p>
        <Steps steps={[
          { title: 'Create Content', desc: 'Follow the brief and shoot media assets.' },
          { title: 'Upload Draft', desc: 'Upload images or video drafts for preliminary checks.' },
          { title: 'Review & Feedback', desc: 'Brand reviews draft. If edits are requested, follow the revisions.' },
          { title: 'Publish Live', desc: 'Post content to your social platform.' },
          { title: 'Submit Live Link', desc: 'Paste the live URL and submit screenshot proofs in the app.' },
        ]} />
      </DocRow>

      <DocRow
        src="/images/media__1783339148925.jpg"
        alt="SpreadB Submit Work Form Filled"
        caption="Filling post description and live social link proof details"
        imageRight={true}
      >
        <H2 id="proof-uploads-heading" style={{ marginTop: 0 }}>Proof Uploads</H2>
        <p style={{ marginTop: 0 }}>
          Enter the exact URL of the live post (e.g. Instagram Reel URL). In addition, you can upload high-resolution images or document attachments (up to 50MB) proving performance metrics or live visual layouts.
        </p>
      </DocRow>

      <DocRow
        src="/images/media__1783339148945.jpg"
        alt="SpreadB Work Submitted Success Modal"
        caption="Confirmation that content is successfully submitted for approval"
        imageRight={false}
      >
        <H2 id="revisions" style={{ marginTop: 0 }}>Quality Review & Revisions</H2>
        <p style={{ marginTop: 0 }}>Once submitted, your work status changes to UNDER REVIEW. Brand Owners inspect the social links and screenshots:</p>
        <Callout type="warning" title="Draft Revisions">
          If requirements are missed, brands can send a revision request with custom instructions. Creators receive an alert, edit the draft, and re-submit it for approval.
        </Callout>
      </DocRow>

      <DocRow
        src="/images/media__1783339148951.jpg"
        alt="SpreadB Application Under Review State"
        caption="My Applications log indicating campaign work is Under Review"
        imageRight={true}
      >
        <H2 id="audit-logs-heading" style={{ marginTop: 0 }}>Audit Under Review</H2>
        <p style={{ marginTop: 0 }}>
          While the application is Under Review, the agreement and chat features remain accessible. You can collaborate and make changes anytime using the Update Details button.
        </p>
      </DocRow>
    </>
  );
}

function Earnings() {
  return (
    <>
      <H1 id="earnings">Earnings & Performance</H1>
      <p className="doc-lead">
        Track your campaign compensation, performance metrics, and ratings received from brands.
      </p>

      <DocRow
        src="/images/media__1783339078192.jpg"
        alt="SpreadB Wallet & Earnings Screen"
        caption="Wallet dashboard featuring balances, package purchase links, and ledger statements"
        imageRight={false}
      >
        <H2 id="overview" style={{ marginTop: 0 }}>Overview & Balance</H2>
        <p style={{ marginTop: 0 }}>
          Managing earnings is simple. Escrow releases credit your wallet immediately upon content approval. Performance metrics help track audience reach.
        </p>

        <h4 style={{ fontSize: '0.925rem', margin: '1rem 0 0.5rem 0' }}>Earnings Dashboard</h4>
        <p>Review current stats under the Wallet tab:</p>
        <ul className="doc-list" style={{ fontSize: '0.85rem' }}>
          <li><strong>Total Earnings:</strong> Cumulative INR earned on the platform.</li>
          <li><strong>Pending Earnings:</strong> Funds currently locked in escrow campaigns.</li>
          <li><strong>Available/Withdrawable:</strong> Funds eligible for immediate payout.</li>
          <li><strong>Transaction logs:</strong> Chronological history of payouts and rejections.</li>
        </ul>
      </DocRow>

      <H2 id="analytics-tracking">Analytics Tracking</H2>
      <p>Submit post metrics to build your platform score: Views, Reach, Impressions, Likes, Comments, Shares, and Engagement Rate.</p>

      <H2 id="feedback-reviews">Ratings & Reviews</H2>
      <Callout type="success" title="Maintain High Ratings">
        After campaign completion, brands rate your professionalism, quality, and delivery speed. High ratings improve your matches and organic profile visibility. You can also rate your experience with the brand.
      </Callout>
    </>
  );
}

function WithdrawMoney() {
  return (
    <>
      <H1 id="withdraw-money">Withdraw Money</H1>
      <p className="doc-lead">
        Transfer your available earnings securely to your registered bank account.
      </p>

      <H2 id="overview">Overview</H2>
      <p>
        SpreadB routes withdrawals via safe payment gateway payout networks, transferring available balances within 24-48 hours.
      </p>

      <H2 id="payment-setup">Payment Setup (KYC)</H2>
      <p>To configure payouts, navigate to Profile → Payment Settings:</p>
      <ul className="doc-list">
        <li><strong>Bank Name & Holder:</strong> Legal name matching your KYC details.</li>
        <li><strong>Account Number:</strong> Official account number.</li>
        <li><strong>IFSC Code:</strong> Bank branch identifier.</li>
        <li><strong>UPI ID:</strong> Optional UPI identifier for instant UPI transfers.</li>
        <li><strong>PAN Card:</strong> Required for tax deductions.</li>
      </ul>

      <H2 id="verification-rules">Bank Account Verification</H2>
      <Callout type="info" title="Verification Checks">
        To prevent transfer errors, SpreadB runs an automated verification check on your bank details. Make sure your account name matches your KYC selfie document precisely to prevent payout delays.
      </Callout>
    </>
  );
}
