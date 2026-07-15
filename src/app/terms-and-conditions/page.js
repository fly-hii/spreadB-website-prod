export const metadata = {
  title: 'Terms and Conditions | SpreadB',
  description: 'Terms and Conditions for using the SpreadB mobile application. Please read carefully before using the app.',
};

export default function TermsAndConditions() {
  return (
    <>
      {/* Hero Banner */}
      <section className="legal-hero">
        <div className="legal-hero-orb legal-hero-orb-1"></div>
        <div className="legal-hero-orb legal-hero-orb-2"></div>
        <div className="legal-hero-particle lp-1"></div>
        <div className="legal-hero-particle lp-2"></div>
        <div className="legal-hero-particle lp-3"></div>
        <div className="container legal-hero-content">
          <div className="legal-hero-badge">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
            </svg>
            Legal Agreement
          </div>
          <h1 className="legal-hero-title">Terms &amp; Conditions</h1>
          <p className="legal-hero-subtitle">Please read these terms carefully before using the SpreadB application.</p>
          <div className="legal-hero-meta">
            <span>Effective: June 12, 2026</span>
            <span className="legal-hero-divider">·</span>
            <span>Last Updated: June 12, 2026</span>
          </div>
        </div>
        <div className="legal-hero-curve">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="var(--background)"/>
          </svg>
        </div>
      </section>

      {/* Content */}
      <div className="container animate-fade-in" style={{ paddingBottom: '4rem' }}>
        <div className="legal-content">

        <p>
          Welcome to SpreadB. These Terms and Conditions (&quot;Terms&quot;) govern your access to and use of the SpreadB mobile application (&quot;App&quot;), 
          operated by SpreadB (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). By downloading, accessing, or using the App, you agree to be bound by these Terms. 
          If you do not agree to these Terms, please do not use the App.
        </p>

        <h2>1. Eligibility</h2>
        <p>
          You must be at least 13 years of age (or the applicable age of consent in your jurisdiction) to use the App. 
          By using the App, you represent and warrant that you meet the eligibility requirements and have the legal capacity to enter into these Terms. 
          If you are using the App on behalf of a business entity, you represent that you have the authority to bind that entity to these Terms.
        </p>

        <h2>2. Account Registration</h2>
        <ul>
          <li>You must create an account to use the App. You agree to provide accurate, current, and complete information during registration.</li>
          <li>You are responsible for maintaining the confidentiality of your account credentials (email and password) and for all activities that occur under your account.</li>
          <li>You agree to notify us immediately of any unauthorized access to or use of your account.</li>
          <li>You may register as either a <strong>Brand</strong> (business seeking influencers for campaigns) or an <strong>Influencer</strong> (content creator offering promotional services).</li>
          <li>We reserve the right to suspend or terminate accounts that contain inaccurate, fraudulent, or misleading information.</li>
        </ul>

        <h2>3. Use of the App</h2>
        <h3>3.1 Permitted Use</h3>
        <p>The App is designed to connect brands and influencers for marketing collaborations. You may use the App to:</p>
        <ul>
          <li>Create and browse promotional campaigns.</li>
          <li>Apply for campaigns and manage applications.</li>
          <li>Communicate with other users via in-app messaging.</li>
          <li>Submit work deliverables (images, videos, documents, and URLs) for campaign fulfillment.</li>
          <li>Create and manage collaboration agreements.</li>
          <li>Purchase and use Sticks (in-app currency) for boosting applications and other features.</li>
          <li>Access AI-powered customer support.</li>
        </ul>

        <h3>3.2 Prohibited Use</h3>
        <p>You agree not to:</p>
        <ul>
          <li>Use the App for any illegal, harmful, or fraudulent activity.</li>
          <li>Impersonate another person or entity, or falsely represent your affiliation with any person or entity.</li>
          <li>Submit false, misleading, or deceptive content, profiles, or campaign information.</li>
          <li>Harass, abuse, threaten, or intimidate other users through in-app messaging or any other feature.</li>
          <li>Upload or transmit viruses, malware, or any harmful code.</li>
          <li>Attempt to reverse-engineer, decompile, or disassemble the App or its underlying technology.</li>
          <li>Circumvent, disable, or interfere with any security features of the App.</li>
          <li>Scrape, data mine, or extract data from the App through automated means.</li>
          <li>Use the App in any manner that could damage, disable, or impair the App&apos;s functionality.</li>
          <li>Create multiple accounts for fraudulent purposes or to manipulate the platform.</li>
        </ul>

        <h2>4. In-App Currency (Sticks)</h2>
        <ul>
          <li><strong>Sticks</strong> are a virtual, in-app currency used within SpreadB to boost campaign applications and access premium features.</li>
          <li>Sticks can be purchased through the App using real money via our payment gateway (supporting UPI, credit/debit cards, wallets, and netbanking).</li>
          <li>Sticks have <strong>no real-world monetary value</strong> and cannot be exchanged for cash, refunded, or transferred to another user, except as explicitly provided within the App.</li>
          <li>All purchases of Sticks are <strong>final and non-refundable</strong>, except where required by applicable law.</li>
          <li>We reserve the right to modify the pricing, availability, and functionality of Sticks at any time with prior notice.</li>
          <li>Sticks balances may be forfeited if your account is terminated for violation of these Terms.</li>
        </ul>

        <h2>5. Payments and Financial Transactions</h2>
        <ul>
          <li>All payment processing is handled by our PCI DSS-compliant secure third-party payment gateway. We do not directly store your full credit card or debit card information.</li>
          <li>By making a purchase, you agree to the payment processor's terms of service and privacy policy.</li>
          <li>You may add bank account details for receiving payouts. You are solely responsible for providing accurate banking information.</li>
          <li>Bank details are verified via email-based OTP verification for security.</li>
          <li>We are not liable for any errors, delays, or issues arising from incorrect banking information provided by you.</li>
        </ul>

        <h2>6. User Content</h2>
        <h3>6.1 Ownership</h3>
        <p>
          You retain ownership of all content you submit through the App, including profile information, campaign details, messages, work submissions (images, videos, documents), and other materials (&quot;User Content&quot;).
        </p>

        <h3>6.2 License Grant</h3>
        <p>
          By submitting User Content, you grant SpreadB a non-exclusive, worldwide, royalty-free, sublicensable license to use, display, reproduce, and distribute your User Content 
          solely for the purpose of operating and providing the App&apos;s services. This license terminates when you delete your User Content or your account, 
          except where the content has been shared with other users or is required for legal compliance.
        </p>

        <h3>6.3 Content Standards</h3>
        <p>You agree that your User Content will not:</p>
        <ul>
          <li>Be defamatory, obscene, abusive, or otherwise objectionable.</li>
          <li>Infringe upon the intellectual property rights of any third party.</li>
          <li>Contain any material that is illegal or promotes illegal activity.</li>
          <li>Contain personal information of others without their consent.</li>
        </ul>
        <p>We reserve the right to remove any User Content that violates these Terms without prior notice.</p>

        <h2>7. Campaigns and Agreements</h2>
        <ul>
          <li>Brands may create promotional campaigns specifying requirements, compensation (in Sticks or otherwise), target platforms, and deadlines.</li>
          <li>Influencers may apply to campaigns, and brands may approve or reject applications at their discretion.</li>
          <li>Users may enter into collaboration agreements through the App. These agreements are between the Brand and the Influencer. SpreadB acts solely as a platform facilitator and is <strong>not a party</strong> to any agreement between users.</li>
          <li>SpreadB does not guarantee the quality, accuracy, or fulfillment of any campaign or collaboration.</li>
          <li>Disputes between users regarding campaigns or agreements should be resolved between the parties. SpreadB may, at its sole discretion, provide mediation support but is under no obligation to do so.</li>
        </ul>

        <h2>8. Intellectual Property</h2>
        <ul>
          <li>The App, including its design, logos (SpreadB branding), code, features, and all related intellectual property, is owned by SpreadB and protected by copyright, trademark, and other intellectual property laws.</li>
          <li>You are granted a limited, non-exclusive, non-transferable, revocable license to use the App for personal or business use in accordance with these Terms.</li>
          <li>You may not copy, modify, distribute, sell, or lease any part of the App without our prior written consent.</li>
        </ul>

        <h2>9. Account Suspension and Termination</h2>
        <ul>
          <li>We reserve the right to suspend or terminate your account at any time, with or without notice, for conduct that we determine violates these Terms or is harmful to other users, us, or third parties.</li>
          <li>You may delete your account at any time through the App&apos;s Profile settings. Upon deletion, your personal data will be removed in accordance with our <a href="/privacy-policy" style={{ color: 'var(--primary)' }}>Privacy Policy</a>.</li>
          <li>Upon termination, your right to use the App ceases immediately, and any unused Sticks in your account may be forfeited.</li>
        </ul>

        <h2>10. Disclaimers</h2>
        <ul>
          <li>The App is provided on an <strong>&quot;AS IS&quot;</strong> and <strong>&quot;AS AVAILABLE&quot;</strong> basis without warranties of any kind, whether express or implied.</li>
          <li>We do not warrant that the App will be uninterrupted, error-free, secure, or free from viruses or other harmful components.</li>
          <li>We do not endorse, verify, or guarantee the identity, claims, or content of any user on the platform.</li>
          <li>We are not responsible for any interactions, transactions, or disputes between users.</li>
        </ul>

        <h2>11. Limitation of Liability</h2>
        <p>
          To the fullest extent permitted by applicable law, SpreadB and its directors, employees, partners, and affiliates shall not be liable for any indirect, incidental, special, consequential, 
          or punitive damages, including but not limited to loss of profits, data, business opportunities, or goodwill, arising out of or in connection with your use of the App, 
          regardless of the cause of action or theory of liability.
        </p>
        <p>
          Our total liability to you for all claims arising from or related to the use of the App shall not exceed the amount you have paid to us in the twelve (12) months preceding the claim.
        </p>

        <h2>12. Indemnification</h2>
        <p>
          You agree to indemnify, defend, and hold harmless SpreadB and its officers, directors, employees, and agents from and against any claims, liabilities, damages, losses, 
          and expenses (including reasonable legal fees) arising out of or in any way connected with your access to or use of the App, your User Content, 
          or your violation of these Terms.
        </p>

        <h2>13. Governing Law and Dispute Resolution</h2>
        <p>
          These Terms shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law provisions. 
          Any disputes arising from or relating to these Terms or the use of the App shall be subject to the exclusive jurisdiction of the courts located in India.
        </p>

        <h2>14. Changes to These Terms</h2>
        <p>
          We reserve the right to modify these Terms at any time. We will notify you of material changes by posting the updated Terms within the App and updating the &quot;Last Updated&quot; date. 
          Your continued use of the App after any changes constitutes your acceptance of the revised Terms. 
          If you do not agree with the updated Terms, you must stop using the App and delete your account.
        </p>

        <h2>15. Severability</h2>
        <p>
          If any provision of these Terms is found to be unenforceable or invalid, that provision shall be limited or eliminated to the minimum extent necessary 
          so that these Terms shall otherwise remain in full force and effect.
        </p>

        <h2>16. Entire Agreement</h2>
        <p>
          These Terms, together with the <a href="/privacy-policy" style={{ color: 'var(--primary)' }}>Privacy Policy</a>, constitute the entire agreement between you and SpreadB 
          regarding your use of the App and supersede any prior agreements.
        </p>

        <h2>17. Contact Us</h2>
        <p>If you have any questions about these Terms, please contact us at:</p>
        <ul>
          <li><strong>Email:</strong> support@spreadb.com</li>
          <li><strong>Support:</strong> Available through the in-app AI Support feature</li>
        </ul>
      </div>
      </div>
    </>
  );
}
