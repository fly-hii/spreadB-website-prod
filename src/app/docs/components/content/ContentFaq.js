'use client';
import { useState } from 'react';
import { H1, H2, Callout } from './DocPrimitives';
import Link from 'next/link';
import DocRow from './DocRow';

function Accordion({ question, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item ${open ? 'open' : ''}`}>
      <button className="faq-question" onClick={() => setOpen(o => !o)}>
        <span>{question}</span>
        <svg className={`faq-chevron ${open ? 'open' : ''}`} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>
      {open && <div className="faq-answer">{children}</div>}
    </div>
  );
}

export default function ContentFaq() {
  return (
    <>
      <H1 id="faq">Frequently Asked Questions</H1>

      <DocRow
        src="/images/media__1783340058122.jpg"
        alt="SpreadB Support Chatbot Screen"
        caption="SpreadB in-app support chat assistant helping resolving account issues"
        imageRight={false}
      >
        <p className="doc-lead" style={{ marginTop: 0 }}>
          Quick answers to the most common questions about SpreadB. Can&apos;t find what you&apos;re looking for?{' '}
          <Link href="/support">Contact Support</Link>.
        </p>
        <p>
          Our platform integrates an automated customer support assistant directly inside the mobile app. Tap the Help icon in your profile settings tab to raise support tickets, verify wallet balances, check transaction logs, or resolve configuration inquiries in real-time.
        </p>
      </DocRow>

      <H2 id="general-faq">General</H2>
      <div className="faq-group">
        <Accordion question="What is SpreadB?">
          <p>SpreadB is an influencer marketing platform that connects Brand Owners with Influencers. Brands post campaigns, influencers apply using Sticks, and both collaborate to complete campaigns with automated payment handling.</p>
        </Accordion>
        <Accordion question="Is SpreadB free to use?">
          <p>Creating an account is completely free for both roles. Influencers receive 100 free Sticks on signup. Brand Owners need to add funds to their wallet to create campaigns (minimum budget ₹499 per influencer).</p>
        </Accordion>
        <Accordion question="Can I change my role (Influencer ↔ Brand Owner)?">
          <p>No — your role is set during account creation and cannot be changed. You would need to create a separate account with the other role.</p>
        </Accordion>
        <Accordion question="Is SpreadB available on iOS and Android?">
          <p>Yes. SpreadB is available on both the Apple App Store (iOS) and Google Play Store (Android). The app requires iOS 13+ or Android 8+.</p>
        </Accordion>
        <Accordion question="What countries does SpreadB support?">
          <p>SpreadB currently focuses on the Indian market with INR (₹) as the currency and a secure payment gateway for payments. International expansion is planned for future releases.</p>
        </Accordion>
      </div>

      <H2 id="payment-faq">Payments & Wallet</H2>
      <div className="faq-group">
        <Accordion question="How do I add money to my wallet?">
          <p>Brand Owners can add money via our payment gateway. Go to Profile → Wallet → Add Money. Enter the amount, complete the secure checkout, and funds will be credited instantly upon payment verification. Minimum: ₹100.</p>
        </Accordion>
        <Accordion question="When do influencers get paid?">
          <p>Influencers are paid when the Brand Owner approves their work submission. The payment is immediately credited to the influencer&apos;s wallet. From there, they can withdraw to their verified bank account.</p>
        </Accordion>
        <Accordion question="Are Sticks refundable?">
          <p>No. Sticks spent on applications are non-refundable, even if your application is rejected. This is by design — it ensures only serious applications reach brands.</p>
        </Accordion>
        <Accordion question="How long does withdrawal take?">
          <p>Withdrawal requests are processed via IMPS bank transfer. Typically within 1–3 business days. You must have verified bank details before withdrawing.</p>
        </Accordion>
        <Accordion question="What happens to held funds if a campaign is cancelled?">
          <p>If a Brand Owner cancels or closes a campaign before all positions are filled, the held funds for unfilled positions are released back to the available wallet balance.</p>
        </Accordion>
      </div>

      <H2 id="campaign-faq">Campaigns</H2>
      <div className="faq-group">
        <Accordion question="How many influencers can I accept per campaign?">
          <p>As many as you set in the &quot;Openings&quot; field when creating the campaign. Each opening requires the budget amount to be held in your wallet. You can set 1 to any number of openings.</p>
        </Accordion>
        <Accordion question="Can I edit a campaign after publishing?">
          <p>Yes. You can update title, description, categories, locations, deadline, and other fields. However, budget and openings changes may require additional wallet adjustments.</p>
        </Accordion>
        <Accordion question="Why can&apos;t I see any campaigns in my feed?">
          <p>This usually happens if your profile categories or location don&apos;t match any active campaigns. Try updating your profile, using the Search feature, or selecting &quot;All&quot; in the category filter.</p>
        </Accordion>
        <Accordion question="What are Boost Sticks?">
          <p>Boost Sticks are optional extra Sticks you add when applying for a campaign. Applicants with more Boost Sticks are ranked higher in the brand&apos;s applicant list, giving them a better chance of being accepted.</p>
        </Accordion>
      </div>

      <H2 id="account-faq">Account</H2>
      <div className="faq-group" style={{ marginBottom: '2rem' }}>
        <Accordion question="I didn&apos;t receive the OTP email. What should I do?">
          <p>Check your spam/junk folder first. If not there, tap &quot;Resend OTP&quot; in the app. OTPs expire in 5 minutes. Ensure you entered your email address correctly during signup. See <Link href="/docs/otp-issues">OTP Issues</Link> for more help.</p>
        </Accordion>
        <Accordion question="Can I use Google or Apple to sign in?">
          <p>Yes. SpreadB supports Google Sign-In and Apple Sign-In on the mobile app. If you originally signed up with email/password, you can also link your Google or Apple account later.</p>
        </Accordion>
        <Accordion question="How do I delete my account?">
          <p>Go to Profile → scroll down → Delete Account. This is permanent and will delete all your data including profile, campaigns/applications, and wallet. This action cannot be undone.</p>
        </Accordion>
        <Accordion question="Are my messages private?">
          <p>Yes. All messages are end-to-end encrypted using AES encryption. Neither SpreadB nor any third party can read your message content. See the <Link href="/docs/e2e-encryption">E2E Encryption guide</Link> for technical details.</p>
        </Accordion>
      </div>

      <Callout type="info" title="Still have questions?">
        <p>If you cannot find the answer to your questions in the FAQ, feel free to open our support chat assistant inside the mobile application or contact our customer team directly at <a href="mailto:support@spreadb.com">support@spreadb.com</a>.</p>
      </Callout>
    </>
  );
}
