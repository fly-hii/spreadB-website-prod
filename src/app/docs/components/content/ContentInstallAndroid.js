'use client';
import Link from 'next/link';
import { H1, H2, Steps, Callout, CompareTable, EmojiIcon } from './DocPrimitives';
import DocRow from './DocRow';

export default function ContentInstallAndroid() {
  return (
    <>
      <H1 id="install-android">Install on Android</H1>
      <p className="doc-lead">
        Learn how to download, install, and set up the SpreadB mobile application on your Android device.
      </p>

      <H2 id="overview">Overview</H2>
      <p>
        The SpreadB Android app enables Brand Owners and Influencers to manage campaigns, communicate securely, receive real-time notifications, and handle payments from anywhere. The app is optimized for Android smartphones and tablets, providing a fast, secure, and responsive experience.
      </p>

      <H2 id="before-you-begin">Before You Begin</H2>
      <p>
        Before installing the application, ensure that your device meets the following requirements:
      </p>
      <CompareTable
        headers={['Requirement', 'Minimum Specification']}
        rows={[
          ['Android Version', 'Android 8.0 (Oreo) or later'],
          ['RAM', '3 GB or higher'],
          ['Storage', 'At least 200 MB available'],
          ['Internet', 'Stable Wi-Fi or Mobile Data'],
          ['Google Play Services', 'Latest Version Recommended'],
        ]}
      />

      <H2 id="installation-methods">Installation Methods</H2>
      <p>SpreadB can be installed using one of the following methods:</p>

      <DocRow
        src="/images/media__1783405773813.jpg"
        alt="SpreadB on Google Play Store"
        caption="SpreadB listing on the Google Play Store"
        imageRight={false}
      >
        <h3 className="doc-h3" style={{ fontSize: '1.2rem', marginTop: 0, marginBottom: '0.75rem', color: 'var(--doc-text-1)' }}>
          Option 1 — Install from Google Play Store (Recommended)
        </h3>
        <div style={{ margin: '1rem 0 1.5rem 0' }}>
          <a
            href="https://play.google.com/store/apps/details?id=com.spreadb.mobile&hl=en_IN"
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
            <svg viewBox="0 0 512 512" width="16" height="18" fill="#ffffff">
              <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58 33.2-60.7-60.7 60.7-60.7 58 33.2c15 8.6 23.8 22.5 23.8 38.2 0 15.7-8.8 29.6-23.8 38.2zM385.4 337.8L104.6 499l220.7-220.7 60.1 59.5z" />
            </svg>
            Get it on Google Play
          </a>
        </div>
        <Steps steps={[
          { title: 'Open Play Store', desc: 'Open the Google Play Store on your device.' },
          { title: 'Search', desc: 'Search for "SpreadB".' },
          { title: 'Install', desc: 'Tap Install on the official app listing.' },
          { title: 'Download', desc: 'Wait until the installation completes.' },
          { title: 'Open', desc: 'Tap Open to launch the app.' },
        ]} />
      </DocRow>
      <Callout type="success" title="Automatic Updates">
        This method ensures you always receive the latest updates, performance tweaks, and security patches automatically.
      </Callout>

      <h3 className="doc-h3" style={{ fontSize: '1.2rem', marginTop: '2rem', marginBottom: '0.75rem', color: 'var(--doc-text-1)' }}>
        Option 2 — Install APK (Enterprise Distribution)
      </h3>
      <p>If you received an APK directly from the SpreadB team:</p>
      <Steps steps={[
        { title: 'Download', desc: 'Download the latest APK file.' },
        { title: 'Open file', desc: 'Open the downloaded file from your notifications or File Manager.' },
        { title: 'Enable source', desc: 'If prompted, enable "Install Unknown Apps" for the target source.' },
        { title: 'Confirm', desc: 'Continue and confirm the installation.' },
        { title: 'Complete', desc: 'Wait for the installation to finish and open the application.' },
      ]} />
      <Callout type="warning" title="Source Verification">
        Only install APK files obtained directly from official SpreadB sources to protect your account security.
      </Callout>

      <H2 id="first-launch">First Launch</H2>
      <p>When you open the app for the first time, you&apos;ll be guided through a quick setup process where you can:</p>
      <ul className="doc-list">
        <li>Explore the platform introduction and walkthrough</li>
        <li>Sign in with your email and password</li>
        <li>Create a new verified account</li>
        <li>Continue with Google Sign-In</li>
        <li>Continue with Apple Sign-In (if supported on your device)</li>
      </ul>

      <H2 id="required-permissions">Required Permissions</H2>
      <p>SpreadB requests only the permissions necessary to provide core functionality:</p>
      <CompareTable
        headers={['Permission', 'Purpose']}
        rows={[
          ['Camera', 'Upload profile photos and campaign content'],
          ['Photos & Media', 'Select images and videos for campaigns and submissions'],
          ['Notifications', 'Receive instant campaign updates and chat notifications'],
          ['Location', 'Discover nearby campaigns matched to your city (optional)'],
          ['Storage', 'Download agreements and documents directly to your downloads folder'],
        ]}
      />
      <p style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: 'var(--doc-text-3)' }}>
        Note: You can manage, allow, or revoke these permissions anytime from your Android Settings application.
      </p>

      <H2 id="sign-in">Sign In</H2>
      <p>After installation is completed:</p>
      <Steps steps={[
        { title: 'Launch App', desc: 'Open the SpreadB application.' },
        { title: 'Enter Email', desc: 'Enter your registered email address.' },
        { title: 'Enter Password', desc: 'Type in your account password.' },
        { title: 'Verify OTP', desc: 'Verify your email OTP code if prompted.' },
        { title: 'Redirect', desc: 'Complete authentication to access your role dashboard.' },
      ]} />

      <H2 id="create-account">Create a New Account</H2>
      <p>If you&apos;re new to the SpreadB platform:</p>
      <ul className="doc-list">
        <li>Choose your account type: <strong>Brand Owner</strong> or <strong>Influencer</strong>.</li>
        <li>Enter your personal details (name, email, secure password).</li>
        <li>Verify your email address using the 6-digit verification OTP.</li>
        <li>Complete your profile settings and start using SpreadB!</li>
      </ul>

      <H2 id="enable-notifications">Enable Notifications</H2>
      <p>To receive campaign invitations, chat messages, payment updates, and important account alerts:</p>
      <Steps steps={[
        { title: 'Open Settings', desc: 'Open your Android Settings app.' },
        { title: 'Select Apps', desc: 'Navigate to Apps → SpreadB.' },
        { title: 'Enable Alerts', desc: 'Select Notifications and toggle on "Allow Notifications".' },
      ]} />
      <Callout type="tip" title="Never Miss a Collaboration">
        Keeping notifications enabled ensures you receive instant replies from brand partners and are notified when escrow funds are released.
      </Callout>

      <H2 id="keeping-updated">Keeping the App Updated</H2>
      <p>We recommend enabling automatic updates from the Google Play Store:</p>
      <ul className="doc-list">
        <li>Open the Google Play Store and search for <strong>SpreadB</strong>.</li>
        <li>Tap the three-dot menu icon in the upper-right corner.</li>
        <li>Enable the <strong>Auto Update</strong> checkbox.</li>
      </ul>
      <p>Regular updates ensure access to new features, performance improvements, security enhancements, and bug fixes.</p>

      <H2 id="troubleshooting">Troubleshooting</H2>
      <div className="doc-detailed-sections">
        <div className="doc-detailed-section" style={{ marginBottom: '1.5rem' }}>
          <h3 className="doc-h3" style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--doc-text-1)', marginBottom: '0.5rem' }}>
            Installation Failed
          </h3>
          <p style={{ color: 'var(--doc-text-2)', fontSize: '0.95rem' }}>
            Ensure your device has at least 200MB of free storage space. Verify that your device is running Android 8.0 or later, and double-check your internet connection if the Play Store download stalls. If installing an APK, re-download the file to make sure it is not corrupted.
          </p>
        </div>
        <div className="doc-detailed-section" style={{ marginBottom: '1.5rem' }}>
          <h3 className="doc-h3" style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--doc-text-1)', marginBottom: '0.5rem' }}>
            App Won&apos;t Open
          </h3>
          <p style={{ color: 'var(--doc-text-2)', fontSize: '0.95rem' }}>
            Try restarting your device. If that doesn&apos;t work, navigate to Android Settings → Apps → SpreadB → Storage, and tap <strong>Clear Cache</strong>. Alternatively, you can uninstall and reinstall the application.
          </p>
        </div>
        <div className="doc-detailed-section" style={{ marginBottom: '1.5rem' }}>
          <h3 className="doc-h3" style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--doc-text-1)', marginBottom: '0.5rem' }}>
            Unable to Sign In
          </h3>
          <p style={{ color: 'var(--doc-text-2)', fontSize: '0.95rem' }}>
            Verify that your email address and password are correct. Make sure your account verification has been completed. If you forgot your password, tap <strong>Forgot Password</strong> on the sign-in screen to trigger a reset email.
          </p>
        </div>
        <div className="doc-detailed-section" style={{ marginBottom: '1.5rem' }}>
          <h3 className="doc-h3" style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--doc-text-1)', marginBottom: '0.5rem' }}>
            Not Receiving OTP
          </h3>
          <p style={{ color: 'var(--doc-text-2)', fontSize: '0.95rem' }}>
            Check your Spam or Junk folders. Ensure your registered email address is correct. Wait a few minutes and tap <strong>Resend OTP</strong> on the verification screen.
          </p>
        </div>
      </div>

      <H2 id="security-recommendations">Security Recommendations</H2>
      <ul className="doc-list">
        <li>Download the application exclusively from the official Google Play Store or links provided directly by SpreadB.</li>
        <li>Never share your OTP codes, password, or sign-in credentials with anyone.</li>
        <li>Enable secure device lock options (PIN, Pattern, Fingerprint, or Face Unlock) on your Android device.</li>
        <li>Always sign out of your account when using shared or public devices.</li>
      </ul>

      <H2 id="next-steps">Next Steps</H2>
      <p>Now that SpreadB is installed, continue with the next guide:</p>
      <div className="doc-related-grid" style={{ gridTemplateColumns: '1fr' }}>
        <Link href="/docs/first-login" className="doc-related-card" style={{ padding: '1.25rem' }}>
          <span className="doc-related-icon" style={{ display: 'inline-flex', alignItems: 'center' }}>
            <EmojiIcon emoji="🔑" size={16} />
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <span className="doc-related-label" style={{ fontWeight: '600' }}>First Login →</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--doc-text-3)' }}>
              Learn how to sign in, verify your account, and complete your initial setup before exploring the platform.
            </span>
          </div>
        </Link>
      </div>
    </>
  );
}
