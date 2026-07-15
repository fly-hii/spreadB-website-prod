'use client';
import Link from 'next/link';
import { H1, H2, Steps, Callout, CompareTable, EmojiIcon } from './DocPrimitives';
import DocRow from './DocRow';

export default function ContentInstallIos() {
  return (
    <>
      <H1 id="install-ios">Install on iOS</H1>
      <p className="doc-lead">
        Learn how to download, install, and set up the SpreadB mobile application on your iPhone or iPad.
      </p>

      <H2 id="overview">Overview</H2>
      <p>
        The SpreadB iOS app allows Brand Owners and Influencers to manage campaigns, communicate securely, receive real-time notifications, track earnings, and access their accounts from anywhere. The application is optimized for the latest iPhone and iPad devices, providing a smooth, secure, and high-performance experience.
      </p>

      <H2 id="before-you-begin">Before You Begin</H2>
      <p>
        Ensure your device meets the following requirements before installing the application.
      </p>
      <CompareTable
        headers={['Requirement', 'Minimum Specification']}
        rows={[
          ['iOS Version', 'iOS 15.0 or later'],
          ['Device', 'iPhone or iPad'],
          ['Storage', 'At least 250 MB available'],
          ['Internet', 'Wi-Fi or Mobile Data'],
          ['Apple ID', 'Required for App Store downloads'],
        ]}
      />

      <H2 id="installation-methods">Installation Methods</H2>
      <p>SpreadB can be installed using one of the following methods:</p>

      <DocRow
        src="/images/media__1783405648690.jpg"
        alt="SpreadB on Apple App Store"
        caption="SpreadB listing on the Apple App Store"
        imageRight={false}
      >
        <h3 className="doc-h3" style={{ fontSize: '1.2rem', marginTop: 0, marginBottom: '0.75rem', color: 'var(--doc-text-1)' }}>
          Option 1 — Install from the Apple App Store (Recommended)
        </h3>
        <div style={{ margin: '1rem 0 1.5rem 0' }}>
          <a
            href="https://apps.apple.com/in/app/spreadb/id6763773938"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: '#E8734A',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '8px',
              padding: '0.5rem 1rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              textDecoration: 'none',
              color: '#ffffff',
              fontSize: '0.9rem',
              fontWeight: '500',
              transition: 'transform 0.2s ease, border-color 0.2s ease',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'scale(1.02)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.4)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
            }}
          >
            <svg viewBox="0 0 384 512" width="14" height="18" fill="#ffffff">
              <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-48-19.1-77.5-19.1-38.3 0-81.2 23.3-101 57.3-41.9 72.4-10.7 180.1 29.8 238.4 20 28.8 43.5 60.6 74.3 59.5 30.1-1.2 41.5-19.1 77.5-19.1 35.8 0 46.5 19.1 77.5 18.4 31.5-.6 52.2-28.8 71.9-57.3 22.7-33 32-65 32.5-66.6-.8-.3-62.9-24.2-63.5-97.3zM276.7 84.3c15.4-19 25.8-45 22.9-71-23.3 1-52.4 16.2-69 35.8-14.7 17.1-27.6 43.8-23.7 69.6 26.2 2 54.2-15.4 69.8-34.4z"/>
            </svg>
            Download on the App Store
          </a>
        </div>
        <Steps steps={[
          { title: 'Open App Store', desc: 'Launch the App Store on your iPhone or iPad.' },
          { title: 'Search', desc: 'Search for "SpreadB".' },
          { title: 'Tap Get', desc: 'Tap the Get button on the official SpreadB app listing.' },
          { title: 'Authenticate', desc: 'Confirm using Face ID, Touch ID, or your Apple ID password.' },
          { title: 'Wait', desc: 'Wait for the download and installation to complete.' },
          { title: 'Open', desc: 'Tap Open to launch the application.' },
        ]} />
      </DocRow>
      <Callout type="success" title="App Store Benefits">
        Installing from the App Store ensures you receive automatic updates, the latest security patches, and new features instantly.
      </Callout>

      <h3 className="doc-h3" style={{ fontSize: '1.2rem', marginTop: '2rem', marginBottom: '0.75rem', color: 'var(--doc-text-1)' }}>
        Option 2 — TestFlight (Beta Testing)
      </h3>
      <p>If you have been invited to test a pre-release version of SpreadB:</p>
      <Steps steps={[
        { title: 'Get TestFlight', desc: 'Install the TestFlight app from the App Store.' },
        { title: 'Open invitation', desc: 'Open the invitation link sent to you by the SpreadB team.' },
        { title: 'Accept invite', desc: 'Accept the invitation for the SpreadB beta.' },
        { title: 'Install beta', desc: 'Tap Install to download the beta build.' },
        { title: 'Launch', desc: 'Launch SpreadB directly from TestFlight or your home screen.' },
      ]} />
      <Callout type="warning" title="Beta Versions">
        TestFlight versions may contain new features that are still under active development and testing.
      </Callout>

      <H2 id="first-launch">First Launch</H2>
      <p>When opening SpreadB for the first time, you&apos;ll be presented with the welcome screen. From here you can:</p>
      <ul className="doc-list">
        <li>Sign in with your credentials</li>
        <li>Create a new account</li>
        <li>Continue with Google Authentication</li>
        <li>Continue with Apple Authentication (if supported)</li>
        <li>Explore and learn about SpreadB core features</li>
      </ul>

      <H2 id="required-permissions">Required Permissions</H2>
      <p>To provide the best experience, SpreadB requests the following permissions on iOS:</p>
      <CompareTable
        headers={['Permission', 'Purpose']}
        rows={[
          ['Notifications', 'Receive instant alerts for campaign invitations, messages, and payouts'],
          ['Camera', 'Capture photos and upload content for active campaigns'],
          ['Photos', 'Select screenshots, images, and videos from your photo library'],
          ['Location (Optional)', 'Discover campaigns nearby and improve matching recommendations'],
          ['Files', 'Upload documents, signature agreements, and contracts'],
        ]}
      />
      <p style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: 'var(--doc-text-3)' }}>
        Note: You can adjust or revoke these permissions at any time through iOS Settings &gt; Privacy &amp; Security.
      </p>

      <H2 id="sign-in">Sign In</H2>
      <p>If you already have a verified SpreadB account:</p>
      <Steps steps={[
        { title: 'Launch App', desc: 'Open the SpreadB application.' },
        { title: 'Tap Sign In', desc: 'Select Sign In on the welcome screen.' },
        { title: 'Enter Credentials', desc: 'Enter your registered email address and secure password.' },
        { title: 'Verify OTP', desc: 'Complete email OTP verification if prompted by security.' },
        { title: 'Access Dashboard', desc: 'Access your specific role dashboard.' },
      ]} />

      <H2 id="create-account">Create a New Account</H2>
      <p>If you&apos;re new to the SpreadB platform:</p>
      <ul className="doc-list">
        <li>Tap <strong>Create Account</strong> on the welcome screen.</li>
        <li>Enter your personal information (name, email, password).</li>
        <li>Verify your email address using the secure 6-digit OTP.</li>
        <li>Select your account type: <strong>Brand Owner</strong> or <strong>Influencer</strong>.</li>
        <li>Complete your profile setup and start exploring collaborations.</li>
      </ul>

      <H2 id="enable-notifications">Enable Notifications</H2>
      <p>Notifications help you stay informed about important updates. To enable notifications on iOS:</p>
      <Steps steps={[
        { title: 'iOS Settings', desc: 'Open the Settings app on your iPhone or iPad.' },
        { title: 'Select Notifications', desc: 'Tap Notifications and scroll down to locate SpreadB.' },
        { title: 'Enable Alerts', desc: 'Toggle on "Allow Notifications" and choose your alert style.' },
      ]} />
      <Callout type="tip" title="Stay Updated">
        Enabling notifications ensures you get notified immediately when a brand accepts your application, when new chat messages arrive, or when wallet payouts are confirmed.
      </Callout>

      <H2 id="keeping-updated">Keeping the App Updated</H2>
      <p>To ensure the best performance and security, periodically check for updates:</p>
      <ul className="doc-list">
        <li>Open the App Store and tap your profile icon in the upper-right corner.</li>
        <li>Scroll down to check for available updates.</li>
        <li>Tap <strong>Update</strong> next to SpreadB if a newer version is available.</li>
      </ul>
      <p>Alternatively, enable automatic iOS updates under Settings &gt; App Store &gt; App Updates &gt; Enable Automatic Downloads.</p>

      <H2 id="troubleshooting">Troubleshooting</H2>
      <div className="doc-detailed-sections">
        <div className="doc-detailed-section" style={{ marginBottom: '1.5rem' }}>
          <h3 className="doc-h3" style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--doc-text-1)', marginBottom: '0.5rem' }}>
            Unable to Install the App
          </h3>
          <p style={{ color: 'var(--doc-text-2)', fontSize: '0.95rem' }}>
            Verify that your device is running iOS 15.0 or later and has at least 250MB of free space. Make sure you are signed in with a valid Apple ID and have a stable cellular or Wi-Fi network connection.
          </p>
        </div>
        <div className="doc-detailed-section" style={{ marginBottom: '1.5rem' }}>
          <h3 className="doc-h3" style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--doc-text-1)', marginBottom: '0.5rem' }}>
            App Won&apos;t Open
          </h3>
          <p style={{ color: 'var(--doc-text-2)', fontSize: '0.95rem' }}>
            Restart your iPhone or iPad. Ensure that both iOS and the SpreadB app are updated to the latest versions. If the issue persists, delete and reinstall the app.
          </p>
        </div>
        <div className="doc-detailed-section" style={{ marginBottom: '1.5rem' }}>
          <h3 className="doc-h3" style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--doc-text-1)', marginBottom: '0.5rem' }}>
            Unable to Sign In
          </h3>
          <p style={{ color: 'var(--doc-text-2)', fontSize: '0.95rem' }}>
            Confirm that your email address and password are correct. Make sure your account has been verified via OTP. Use the <strong>Forgot Password</strong> link to trigger a password reset if necessary.
          </p>
        </div>
        <div className="doc-detailed-section" style={{ marginBottom: '1.5rem' }}>
          <h3 className="doc-h3" style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--doc-text-1)', marginBottom: '0.5rem' }}>
            Not Receiving OTP
          </h3>
          <p style={{ color: 'var(--doc-text-2)', fontSize: '0.95rem' }}>
            Check your Spam and Junk email folders. Ensure your registered email is correct. Wait a few minutes and tap <strong>Resend OTP</strong> on the sign-in/verification screen.
          </p>
        </div>
      </div>

      <H2 id="security-recommendations">Security Recommendations</H2>
      <ul className="doc-list">
        <li>Download SpreadB exclusively from the official Apple App Store or authorized TestFlight beta invitations.</li>
        <li>Never share your OTP codes, password, or sign-in credentials.</li>
        <li>Enable biometric device lock (Face ID or Touch ID) on your Apple device.</li>
        <li>Keep your device updated with the latest Apple iOS security updates.</li>
        <li>Sign out of the app when using public or shared devices.</li>
      </ul>

      <H2 id="next-steps">Next Steps</H2>
      <p>Now that SpreadB is installed on your iPhone, continue with the next guide:</p>
      <div className="doc-related-grid" style={{ gridTemplateColumns: '1fr' }}>
        <Link href="/docs/first-login" className="doc-related-card" style={{ padding: '1.25rem' }}>
          <span className="doc-related-icon" style={{ display: 'inline-flex', alignItems: 'center' }}>
            <EmojiIcon emoji="🔑" size={16} />
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <span className="doc-related-label" style={{ fontWeight: '600' }}>First Login →</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--doc-text-3)' }}>
              Learn how to sign in, verify your account, complete your profile, and begin using SpreadB.
            </span>
          </div>
        </Link>
      </div>
    </>
  );
}
