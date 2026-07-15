'use client';
import { H1, H2, Steps, Callout, Code, EmojiIcon } from './DocPrimitives';
import DocRow from './DocRow';

export default function ContentCreateAccount() {
  return (
    <>
      <H1 id="create-account">Create an Account</H1>
      <p className="doc-lead">
        Get started with SpreadB by creating your account in minutes. Account creation requires a valid email address for OTP verification.
      </p>

      <DocRow
        src="/images/media__1783340535569.jpg"
        alt="SpreadB Influencer Account Registration"
        caption="Creating an account as an Influencer"
        imageRight={false}
      >
        <H2 id="signup" style={{ marginTop: 0 }}>Sign Up Steps</H2>
        <Steps steps={[
          { title: 'Open the SpreadB app', desc: 'Download from the App Store (iOS) or Google Play (Android) and open the app.' },
          { title: 'Tap "Create Account"', desc: 'On the Welcome screen, tap "Get Started" or "Sign Up" to begin registration.' },
          { title: 'Fill in your details', desc: 'Enter your first name, last name, email address, and a strong password.' },
        ]} />
      </DocRow>

      <DocRow
        src="/images/media__1783340599683.jpg"
        alt="SpreadB Brand Owner Registration Screen"
        caption="Creating an account as a Brand Owner"
        imageRight={true}
      >
        <H2 id="password-reqs-heading" style={{ marginTop: 0 }}>Password Strength</H2>
        <Callout type="warning" title="Strong Password Required">
          SpreadB enforces strong passwords: minimum 8 characters with at least one uppercase letter, one lowercase letter, one number, and one special character (e.g., <code>MyPass@123</code>).
        </Callout>
        <p style={{ marginTop: '1rem' }}>
          Select the checkbox to accept the Privacy Policy and Terms of Conditions before hitting the register submit action button.
        </p>
      </DocRow>

      <H2 id="email-otp">Email OTP Verification</H2>
      <p>After signup, a 6-digit OTP is sent to your registered email. You have <strong>5 minutes</strong> to verify.</p>
      <Steps steps={[
        { title: 'Check your email', desc: 'Look for an email from SpreadB with the subject "Verify Your Email - OTP".' },
        { title: 'Enter the OTP', desc: 'Type the 6-digit code in the verification screen.' },
        { title: 'Resend if needed', desc: 'If the OTP expires, tap "Resend OTP" to get a new code.' },
        { title: 'Verification complete', desc: 'On success, your account is verified and you receive 100 free Sticks (Influencers only).' },
      ]} />

      <DocRow
        src="/images/media__1783341734961.jpg"
        alt="SpreadB Role Selection Onboarding Screen"
        caption="Toggling between Influencer and Brand Owner roles during app welcome onboarding"
        imageRight={false}
      >
        <H2 id="choose-role" style={{ marginTop: 0 }}>Choose Your Role</H2>
        <p style={{ marginTop: 0 }}>
          Selecting either "Influencer" or "Brand Owner" determines your experience, settings, and navigation layout. Choose carefully as roles cannot be swapped later.
        </p>

        <div className="doc-role-cards" style={{ marginTop: '1rem' }}>
          <div className="doc-role-card" style={{ borderColor: '#4A8FD422', padding: '1rem' }}>
            <span className="doc-role-icon" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <EmojiIcon emoji="🏢" size={24} />
            </span>
            <h4 style={{ margin: '0.5rem 0 0 0' }}>Brand Owner</h4>
            <ul className="doc-list" style={{ marginTop: '0.5rem', fontSize: '0.85rem' }}>
              <li>Create and manage campaigns</li>
              <li>Fund campaigns via wallet escrow</li>
            </ul>
          </div>
          <div className="doc-role-card" style={{ borderColor: '#E8734A22', padding: '1rem' }}>
            <span className="doc-role-icon" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <EmojiIcon emoji="🌟" size={24} />
            </span>
            <h4 style={{ margin: '0.5rem 0 0 0' }}>Influencer</h4>
            <ul className="doc-list" style={{ marginTop: '0.5rem', fontSize: '0.85rem' }}>
              <li>Browse and apply for campaigns</li>
              <li>Use Sticks to pitch proposals</li>
            </ul>
          </div>
        </div>
      </DocRow>

      <H2 id="complete-setup">Complete Setup</H2>
      <p>After verification, you&apos;ll be prompted to complete your profile:</p>
      <ul className="doc-list" style={{ marginBottom: '2rem' }}>
        <li><strong>Influencers:</strong> Add categories, social media handles, follower counts, bio, and location</li>
        <li><strong>Brand Owners:</strong> Add brand name, industry, description, and website</li>
      </ul>
      <Callout type="info" title="Profile Required for Campaigns">
        Brand Owners must complete their profile (brand name, industry, description) before creating a campaign.
      </Callout>
    </>
  );
}
