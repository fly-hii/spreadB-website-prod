'use client';
import { H1, H2, H3, Callout, Code, CompareTable, Badge, EmojiIcon } from './DocPrimitives';

export default function ContentWhatIsSpreadb() {
  return (
    <>
      <H1 id="what-is-spreadb">What is SpreadB?</H1>
      <p className="doc-lead">
        SpreadB is a mobile application that connects <strong>Brand Owners</strong> with <strong>Influencers</strong> for marketing campaigns. It&apos;s a marketplace where brands can post promotional opportunities and influencers can apply, collaborate, and earn.
      </p>

      <H2 id="introduction">Introduction</H2>
      <p>
        Unlike traditional agency models, SpreadB operates as a self-service marketplace. Brands post campaigns, influencers apply, both parties agree on terms via a digital contract, and payment is handled automatically through the platform wallet system.
      </p>

      <H2 id="key-concepts">Key Concepts</H2>

      <H3 id="sticks"><EmojiIcon emoji="🪄" size={20} style={{ display: 'inline-flex', alignSelf: 'center', marginRight: '6px', verticalAlign: 'middle' }} /> What are Sticks?</H3>
      <p>
        <Badge label="Influencer Only" color="#E8734A" /> Sticks are SpreadB&apos;s virtual currency used by influencers to apply for campaigns. Every campaign requires a minimum number of Sticks to apply. Influencers receive <strong>100 free Sticks</strong> on account verification.
      </p>
      <Callout type="tip" title="Sticks vs Real Money">
        Sticks are only used for applying to campaigns — they are <em>not</em> real money. Real earnings go into the influencer&apos;s wallet as INR.
      </Callout>

      <H3 id="campaigns"><EmojiIcon emoji="📣" size={20} style={{ display: 'inline-flex', alignSelf: 'center', marginRight: '6px', verticalAlign: 'middle' }} /> Campaigns</H3>
      <p>
        Campaigns (called <em>Promotions</em> in the API) are created by Brand Owners. Each campaign has a budget, required Sticks, location, category, duration, and number of openings. Once published, influencers can browse and apply.
      </p>

      <H3 id="wallet"><EmojiIcon emoji="💰" size={20} style={{ display: 'inline-flex', alignSelf: 'center', marginRight: '6px', verticalAlign: 'middle' }} /> Wallet</H3>
      <p>
        Both roles have a wallet, but they work differently:
      </p>
      <CompareTable
        headers={['Feature', 'Brand Owner', 'Influencer']}
        rows={[
          ['Add Money', true, false],
          ['Hold Funds', true, false],
          ['Receive Earnings', false, true],
          ['Withdraw to Bank', false, true],
          ['Sticks Balance', false, true],
          ['Recharge', true, false],
        ]}
      />

      <H2 id="platform-roles">Platform Roles</H2>
      <p>SpreadB has two core user roles:</p>
      <div className="doc-role-cards">
        <div className="doc-role-card" style={{ borderColor: '#4A8FD422' }}>
          <span className="doc-role-icon" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
            <EmojiIcon emoji="🏢" size={28} />
          </span>
          <h4>Brand Owner</h4>
          <p>Creates campaigns, manages influencer collaborations, controls budget from wallet.</p>
        </div>
        <div className="doc-role-card" style={{ borderColor: '#E8734A22' }}>
          <span className="doc-role-icon" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
            <EmojiIcon emoji="🌟" size={28} />
          </span>
          <h4>Influencer</h4>
          <p>Browses campaigns, applies using Sticks, submits work, earns payment.</p>
        </div>
      </div>
    </>
  );
}
