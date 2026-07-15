'use client';
import { H1, H2, Callout } from './DocPrimitives';

export default function ContentE2E() {
  return (
    <>
      <H1 id="e2e-encryption">End-to-End Encryption</H1>
      <p className="doc-lead">
        All messages on SpreadB are encrypted end-to-end to protect user privacy. Neither the server nor any third party can read your messages.
      </p>

      <H2 id="overview-e2ee">Overview</H2>
      <Callout type="success" title="Privacy First">
        SpreadB implements secure end-to-end encryption for all user communications. The encryption keys are derived client-side and never sent to the server.
      </Callout>
      <p>Messages are encrypted before leaving the device and decrypted only on the recipient&apos;s device. The server acts as a relay and stores only the encrypted ciphertext.</p>

      <H2 id="how-it-works">How it Works</H2>
      <div className="doc-flow-steps" style={{ flexDirection: 'column', gap: '0.75rem' }}>
        <div className="doc-flow-step-full">
          <span className="doc-flow-num">1</span>
          <div>
            <strong>Key Derivation</strong>
            <p>A secure shared secret key is derived locally on both devices using secure key derivation protocols. This key remains on the local device and is never transmitted over the network.</p>
          </div>
        </div>
        <div className="doc-flow-step-full">
          <span className="doc-flow-num">2</span>
          <div>
            <strong>Encryption</strong>
            <p>Message text is encrypted locally using the derived key and strong cryptographic standards before being transmitted to the platform APIs.</p>
          </div>
        </div>
        <div className="doc-flow-step-full">
          <span className="doc-flow-num">3</span>
          <div>
            <strong>Storage</strong>
            <p>The encrypted ciphertext is stored in the database. The server does not possess the keys required to decrypt or view the plaintext message content.</p>
          </div>
        </div>
        <div className="doc-flow-step-full">
          <span className="doc-flow-num">4</span>
          <div>
            <strong>Decryption</strong>
            <p>The authorized recipient decrypts the ciphertext locally on their device using the securely derived matching key.</p>
          </div>
        </div>
      </div>

      <H2 id="safety-filters">Safety Filters</H2>
      <Callout type="warning" title="Content Restrictions">
        Safety checks are performed on-device prior to encryption to ensure platform compliance. To protect users and prevent off-platform transactions, messages containing contact details like phone numbers or email addresses are automatically blocked.
      </Callout>
      <p>The safety filter detects:</p>
      <ul className="doc-list">
        <li>Email addresses (regex: standard email pattern)</li>
        <li>Phone numbers (10+ digit sequences, including spelled-out numbers like &quot;nine eight seven...&quot;)</li>
      </ul>
    </>
  );
}
