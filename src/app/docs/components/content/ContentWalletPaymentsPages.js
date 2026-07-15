'use client';
import Link from 'next/link';
import { H1, H2, Steps, Callout, CompareTable, EmojiIcon } from './DocPrimitives';
import DocRow from './DocRow';

export default function ContentWalletPaymentsPages({ slug }) {
  switch (slug) {
    case 'wallet-overview':
      return <WalletOverview />;
    case 'add-money':
      return <AddMoney />;
    case 'payment-gateway':
      return <PaymentGateway />;
    case 'withdraw-funds':
      return <WithdrawFunds />;
    case 'sticks':
      return <Sticks />;
    case 'purchase-sticks':
      return <PurchaseSticks />;
    default:
      return (
        <div>
          <H1>Wallet & Payments</H1>
          <p>Topic content coming soon.</p>
        </div>
      );
  }
}

function WalletOverview() {
  return (
    <>
      <H1 id="wallet-overview">Wallet Overview</H1>
      <p className="doc-lead">
        The SpreadB Wallet is the central financial hub of the platform, designed to simplify campaign funding, influencer earnings, and secure transactions.
      </p>

      <DocRow
        src="/images/media__1783339078192.jpg"
        alt="SpreadB Wallet and Earnings Dashboard"
        caption="Creator wallet dashboard showcasing withdrawable earnings and transaction history"
        imageRight={false}
      >
        <H2 id="overview" style={{ marginTop: 0 }}>Overview & Available Balances</H2>
        <p>
          It enables seamless money management for both Brand Owners and Influencers, ensuring every financial interaction is transparent, secure, and traceable.
        </p>
        <p>
          Available balances can be used directly within the platform—whether for purchasing Sticks bundles, funding marketing campaigns, or withdrawing cash directly to verified bank accounts.
        </p>
      </DocRow>

      <H2 id="wallet-types">Wallet Types</H2>
      <p>SpreadB provides two wallet experiences based on your account type:</p>
      <div className="doc-info-cards" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
        <div className="doc-info-card" style={{ borderLeft: '4px solid var(--doc-primary)', background: 'var(--doc-bg-code)', padding: '1rem', borderRadius: '4px' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--doc-text-1)', fontWeight: '600', margin: '0 0 0.5rem 0' }}>
            <EmojiIcon emoji="🏢" size={16} /> Brand Owner Wallet
          </h4>
          <ul style={{ paddingLeft: '1.25rem', fontSize: '0.9rem', color: 'var(--doc-text-2)', lineHeight: '1.5', margin: 0 }}>
            <li>Add funds to your account.</li>
            <li>Fund influencer marketing campaigns.</li>
            <li>Hold campaign budgets securely until campaign completion.</li>
            <li>Track campaign expenses.</li>
            <li>View complete payment history.</li>
            <li>Download invoices and transaction reports.</li>
          </ul>
        </div>
        <div className="doc-info-card" style={{ borderLeft: '4px solid var(--doc-primary)', background: 'var(--doc-bg-code)', padding: '1rem', borderRadius: '4px' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--doc-text-1)', fontWeight: '600', margin: '0 0 0.5rem 0' }}>
            <EmojiIcon emoji="🌟" size={16} /> Influencer Wallet
          </h4>
          <ul style={{ paddingLeft: '1.25rem', fontSize: '0.9rem', color: 'var(--doc-text-2)', lineHeight: '1.5', margin: 0 }}>
            <li>Receive campaign payments.</li>
            <li>View available earnings.</li>
            <li>Track completed payments.</li>
            <li>Withdraw earnings to your registered bank account.</li>
            <li>Monitor transaction history.</li>
          </ul>
        </div>
      </div>

      <H2 id="wallet-dashboard">Wallet Dashboard</H2>
      <p>Your wallet dashboard displays:</p>
      <ul className="doc-list">
        <li>Available Balance</li>
        <li>Held Balance</li>
        <li>Pending Payments</li>
        <li>Completed Payments</li>
        <li>Total Transactions</li>
        <li>Recent Activity</li>
        <li>Campaign Spending</li>
        <li>Withdrawal History</li>
      </ul>

      <H2 id="wallet-security">Wallet Security</H2>
      <p>Every wallet transaction is protected using:</p>
      <ul className="doc-list">
        <li>SSL Encryption</li>
        <li>Secure Payment Gateway</li>
        <li>OTP Verification (when applicable)</li>
        <li>Transaction Logging</li>
        <li>Fraud Detection</li>
      </ul>

      <H2 id="payment-verification">Payment Verification</H2>
      <p>All deposits and recharges undergo real-time cryptographic signature checks to verify the payment integrity before adding credits to your wallet.</p>

      <H2 id="transaction-status">Transaction Status</H2>
      <p>Every transaction follows a lifecycle:</p>
      <Steps steps={[
        { title: 'Initiated', desc: 'The transfer is requested.' },
        { title: 'Processing', desc: 'Gateway verifies and transfers funds.' },
        { title: 'Successful', desc: 'Completed and balance is updated.' },
      ]} />
      <p>If an issue occurs:</p>
      <Steps steps={[
        { title: 'Initiated', desc: 'The transfer is requested.' },
        { title: 'Failed', desc: 'Transaction terminated and cancelled.' },
      ]} />

      <H2 id="transaction-history">Transaction History</H2>
      <p>Every wallet activity is recorded. You can view:</p>
      <ul className="doc-list">
        <li>Transaction ID</li>
        <li>Payment Type</li>
        <li>Amount</li>
        <li>Status</li>
        <li>Date & Time</li>
        <li>Campaign Reference</li>
        <li>Payment Method</li>
      </ul>

      <H2 id="best-practices">Best Practices</H2>
      <Callout type="success" title="Wallet Management">
        Keep sufficient wallet balance before creating campaigns. Review transaction history regularly, download monthly reports for accounting, and never share payment credentials.
      </Callout>
    </>
  );
}

function AddMoney() {
  return (
    <>
      <H1 id="add-money">Add Money</H1>
      <p className="doc-lead">
        Before launching campaigns, Brand Owners must add funds to their wallet.
      </p>

      <DocRow
        src="/images/media__1783339917087.jpg"
        alt="SpreadB Wallet Add Money Modal"
        caption="Accessing the add money modal overlay within the mobile application"
        imageRight={false}
      >
        <H2 id="overview" style={{ marginTop: 0 }}>Overview & Recharge Modal</H2>
        <p style={{ marginTop: 0 }}>
          Funds added to your wallet can immediately be used to create campaigns and pay influencers. All transactions are securely routed through our official checkout gateway.
        </p>
        <p>
          Specify the amount you wish to add, and click the Continue button to load the secure payment gateway form overlay.
        </p>
      </DocRow>

      <H2 id="supported-methods">Supported Payment Methods</H2>
      <p>SpreadB supports secure online payments through our payment gateway. Available methods include:</p>
      <ul className="doc-list">
        <li>UPI (GPay, PhonePe, Paytm, BHIM)</li>
        <li>Credit Card & Debit Card (Visa, Mastercard, RuPay, Maestro)</li>
        <li>Net Banking (All major Indian banks)</li>
        <li>Wallets & EMI (Supported Banks)</li>
      </ul>

      <H2 id="how-to-add">How to Add Money</H2>
      <Steps steps={[
        { title: 'Open Wallet', desc: 'Navigate to the Wallet tab in your profile.' },
        { title: 'Click Add Money', desc: 'Tap the Add Money button.' },
        { title: 'Enter Amount', desc: 'Enter the amount you wish to add.' },
        { title: 'Select Method', desc: 'Choose your payment method in the secure payment overlay.' },
        { title: 'Checkout', desc: 'Complete the secure checkout verification.' },
        { title: 'Confirm', desc: 'Wait for confirmation; funds are credited instantly.' },
      ]} />

      <H2 id="confirmation">Payment Confirmation</H2>
      <p>After a successful payment:</p>
      <ul className="doc-list">
        <li>Wallet balance updates automatically.</li>
        <li>A payment receipt is generated.</li>
        <li>Transaction history is updated.</li>
        <li>Email confirmation is sent.</li>
      </ul>

      <H2 id="failed-payments">Failed Payments</H2>
      <p>If payment fails:</p>
      <ul className="doc-list">
        <li>No money is deducted (or it is refunded automatically within 3-5 business days if debited).</li>
        <li>You may retry the payment with a different method.</li>
        <li>Contact support if the issue persists.</li>
      </ul>

      <H2 id="tips">Tips</H2>
      <Callout type="tip" title="Payment Tips">
        Ensure a stable internet connection during payment. Do not refresh or close the payment page, and wait for confirmation before closing the app.
      </Callout>
    </>
  );
}

function PaymentGateway() {
  return (
    <>
      <H1 id="payment-gateway">Payment Gateway</H1>
      <p className="doc-lead">
        SpreadB uses a secure payment gateway to provide fast and reliable online transactions.
      </p>

      <H2 id="overview">Overview</H2>
      <p>
        The payment gateway enables businesses to fund campaigns and process payments using multiple payment methods while maintaining industry-standard security.
      </p>

      <H2 id="features">Features</H2>
      <ul className="doc-list">
        <li>PCI-DSS Compliant secure environment</li>
        <li>Custom 1-click secure checkout overlay</li>
        <li>Multiple payment methods support</li>
        <li>Instant payment confirmation & automated webhook verification</li>
        <li>Encrypted transaction logs</li>
      </ul>

      <H2 id="supported-methods">Supported Methods</H2>
      <ul className="doc-list">
        <li>UPI, Visa, Mastercard, RuPay, Debit Cards, Credit Cards, Net Banking, and Wallets.</li>
      </ul>

      <H2 id="payment-flow">Payment Flow</H2>
      <Steps steps={[
        { title: 'Wallet Request', desc: 'Click Add Money on the Wallet screen.' },
        { title: 'Secure Checkout', desc: 'Payment gateway overlay opens on the screen.' },
        { title: 'Processing', desc: 'Bank or provider processes the transfer request.' },
        { title: 'Verification', desc: 'Backend validates secure signature hashes.' },
        { title: 'Wallet Updated', desc: 'Balance reflects the new funds immediately.' },
      ]} />

      <H2 id="security">Security</H2>
      <Callout type="success" title="Card Safety">
        All payment information is processed securely through our payment gateway. SpreadB never stores your card numbers or CVVs on its servers.
      </Callout>

      <H2 id="troubleshooting">Troubleshooting</H2>
      <div className="doc-detailed-sections">
        <div className="doc-detailed-section" style={{ marginBottom: '1.5rem' }}>
          <h3 className="doc-h3" style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--doc-text-1)', marginBottom: '0.5rem' }}>
            Payment Pending
          </h3>
          <p style={{ color: 'var(--doc-text-2)', fontSize: '0.95rem' }}>
            Wait a few minutes for confirmation. Webhook delays can sometimes slow down balance updates.
          </p>
        </div>
        <div className="doc-detailed-section" style={{ marginBottom: '1.5rem' }}>
          <h3 className="doc-h3" style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--doc-text-1)', marginBottom: '0.5rem' }}>
            Payment Failed
          </h3>
          <p style={{ color: 'var(--doc-text-2)', fontSize: '0.95rem' }}>
            Retry the transaction or use another payment method (such as UPI instead of Netbanking).
          </p>
        </div>
        <div className="doc-detailed-section" style={{ marginBottom: '1.5rem' }}>
          <h3 className="doc-h3" style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--doc-text-1)', marginBottom: '0.5rem' }}>
            Money Deducted but Wallet Not Updated
          </h3>
          <p style={{ color: 'var(--doc-text-2)', fontSize: '0.95rem' }}>
            Refresh your wallet. If the issue persists, contact SpreadB Support with your payment reference number.
          </p>
        </div>
      </div>
    </>
  );
}

function WithdrawFunds() {
  return (
    <>
      <H1 id="withdraw-funds">Withdraw Funds</H1>
      <p className="doc-lead">
        Influencers can transfer their available wallet earnings to their verified bank accounts.
      </p>

      <H2 id="overview">Overview</H2>
      <p>
        Withdrawals are securely processed via IMPS/NEFT, transferring requested funds directly to your verified bank account details within 24-48 business hours.
      </p>

      <H2 id="withdrawal-process">Withdrawal Process</H2>
      <Steps steps={[
        { title: 'Verify KYC', desc: 'Ensure your KYC identity status is approved.' },
        { title: 'Add Bank Account', desc: 'Link and verify bank account and IFSC details.' },
        { title: 'Enter Amount', desc: 'Specify amount to withdraw (minimum ₹100).' },
        { title: 'Submit Request', desc: 'Tap Withdraw. Request is logged for review.' },
        { title: 'Direct Deposit', desc: 'Funds are transferred securely to your account.' },
      ]} />

      <H2 id="history">Withdrawal History</H2>
      <p>Track your withdrawals including request date, amount, reference number, and status.</p>

      <H2 id="statuses">Common Statuses</H2>
      <ul className="doc-list">
        <li><strong>Requested:</strong> Withdrawal application submitted.</li>
        <li><strong>Processing:</strong> Payout is being processed by our bank partner.</li>
        <li><strong>Successful:</strong> Funds credited successfully.</li>
        <li><strong>Failed / Cancelled:</strong> Transaction rejected due to incorrect bank details.</li>
      </ul>

      <H2 id="best-practices">Best Practices</H2>
      <Callout type="tip" title="Payout Security">
        Verify bank details before requesting. Withdraw only to your own account, and monitor withdrawal history regularly.
      </Callout>
    </>
  );
}

function Sticks() {
  return (
    <>
      <H1 id="sticks">Sticks</H1>
      <p className="doc-lead">
        Sticks are SpreadB&apos;s virtual platform credits that Influencers use to apply for campaigns and increase their visibility.
      </p>

      <DocRow
        src="/images/media__1783338961168.jpg"
        alt="SpreadB Sticks Balance Screen"
        caption="Sticks balance indicator widget and log tracker inside the mobile app"
        imageRight={false}
      >
        <H2 id="overview" style={{ marginTop: 0 }}>Overview & Dashboard Balance</H2>
        <p style={{ marginTop: 0 }}>
          Unlike wallet money, Sticks cannot be withdrawn or transferred. They are used purely for platform applications and proposal prioritizations.
        </p>
        <p>
          Sticks help ensure meaningful applications and encourage high-quality campaign participation. It prevents spamming of brand campaigns.
        </p>
      </DocRow>

      <H2 id="how-used">How Sticks Are Used</H2>
      <p>Influencers spend Sticks to:</p>
      <ul className="doc-list">
        <li>Apply for campaigns.</li>
        <li>Boost applications to rank higher in proposals.</li>
        <li>Improve overall campaign visibility.</li>
        <li>Access premium brand opportunities.</li>
      </ul>

      <H2 id="getting-started">Getting Started</H2>
      <p>Every new Influencer receives a welcome bonus of <strong>100 Free Sticks</strong> after successfully creating and verifying their account.</p>

      <H2 id="using-sticks">Using Sticks</H2>
      <Steps steps={[
        { title: 'Find Campaign', desc: 'Browse the campaign catalog.' },
        { title: 'Apply Now', desc: 'Click Apply. The base application costs 20 Sticks.' },
        { title: 'Sticks Deducted', desc: 'Sticks are debited from your account balance.' },
      ]} />
      <p style={{ marginTop: '1rem' }}>Additional Sticks may be used to boost your application ranking.</p>

      <H2 id="stick-balance">Stick Balance</H2>
      <p>Your dashboard displays:</p>
      <ul className="doc-list">
        <li>Available Sticks</li>
        <li>Used Sticks</li>
        <li>Purchased Sticks</li>
        <li>Bonus Sticks</li>
        <li>Recent Stick Transactions</li>
      </ul>

      <H2 id="stick-history">Stick History</H2>
      <p>Every Stick activity is logged. Examples include Welcome Bonus, Campaign Application debits, Boost Purchases, and Promotional Bonuses.</p>

      <H2 id="notes">Important Notes</H2>
      <Callout type="warning" title="Stick Rules">
        Sticks are non-refundable and cannot be exchanged for money. Unused Sticks remain in your account and do not expire.
      </Callout>
    </>
  );
}

function PurchaseSticks() {
  return (
    <>
      <H1 id="purchase-sticks">Purchase Sticks</H1>
      <p className="doc-lead">
        If your Stick balance is low, you can purchase additional Stick packages directly from the SpreadB application.
      </p>

      <DocRow
        src="/images/media__1783338741671.jpg"
        alt="SpreadB Purchase Sticks Package Screen"
        caption="Sticks package purchase screen showcasing various bundle packages available"
        imageRight={false}
      >
        <H2 id="overview" style={{ marginTop: 0 }}>Overview & Package Selection</H2>
        <p style={{ marginTop: 0 }}>
          Purchased Sticks are credited instantly after successful payment. Top up your balance to keep applying to campaigns and boosting your visibility.
        </p>
        <p>
          Select from the tiered options in the shop: Starter, Growth, Professional, or Premium bundles depending on your application frequency.
        </p>
      </DocRow>

      <H2 id="packages">Available Packages</H2>
      <CompareTable
        headers={['Package', 'Sticks', 'Best For']}
        rows={[
          ['Starter', '100', 'New Influencers'],
          ['Growth', '300', 'Active Users'],
          ['Professional', '750', 'Frequent Applicants'],
          ['Premium', '1500', 'Power Users'],
        ]}
      />

      <H2 id="how-to-purchase">How to Purchase</H2>
      <Steps steps={[
        { title: 'Open Wallet', desc: 'Go to Wallet in your profile menu.' },
        { title: 'Select Purchase Sticks', desc: 'Tap the Purchase Sticks button.' },
        { title: 'Choose Package', desc: 'Select your preferred pack.' },
        { title: 'Continue', desc: 'Proceed to the secure checkout overlay.' },
        { title: 'Complete Payment', desc: 'Authorize UPI, card, or netbanking transfer. Sticks are added instantly.' },
      ]} />

      <H2 id="process">Payment Process</H2>
      <Steps steps={[
        { title: 'Select Package', desc: 'Pick your desired Stick bundle.' },
        { title: 'Choose Payment Method', desc: 'Choose UPI, cards, or netbanking.' },
        { title: 'Secure Checkout', desc: 'Authenticate in the checkout gateway.' },
        { title: 'Payment Success', desc: 'Transaction completed successfully.' },
        { title: 'Sticks Added Instantly', desc: 'Sticks are added instantly to your wallet.' },
      ]} />

      <H2 id="history">Purchase History</H2>
      <p>Track all Stick purchases, including package name, number of sticks, payment amount, date, and status.</p>

      <H2 id="faq">Frequently Asked Questions</H2>
      <div className="doc-detailed-sections">
        <div className="doc-detailed-section" style={{ marginBottom: '1.5rem' }}>
          <h3 className="doc-h3" style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--doc-text-1)', marginBottom: '0.5rem' }}>
            Do Sticks expire?
          </h3>
          <p style={{ color: 'var(--doc-text-2)', fontSize: '0.95rem' }}>
            No. Purchased Sticks remain in your account indefinitely unless otherwise stated in promotional offers.
          </p>
        </div>
        <div className="doc-detailed-section" style={{ marginBottom: '1.5rem' }}>
          <h3 className="doc-h3" style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--doc-text-1)', marginBottom: '0.5rem' }}>
            Can I transfer Sticks?
          </h3>
          <p style={{ color: 'var(--doc-text-2)', fontSize: '0.95rem' }}>
            No. Sticks are strictly tied to your account and cannot be transferred or gifted to other users.
          </p>
        </div>
        <div className="doc-detailed-section" style={{ marginBottom: '1.5rem' }}>
          <h3 className="doc-h3" style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--doc-text-1)', marginBottom: '0.5rem' }}>
            Can I get a refund?
          </h3>
          <p style={{ color: 'var(--doc-text-2)', fontSize: '0.95rem' }}>
            Stick purchases are non-refundable once successfully credited to your account.
          </p>
        </div>
        <div className="doc-detailed-section" style={{ marginBottom: '1.5rem' }}>
          <h3 className="doc-h3" style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--doc-text-1)', marginBottom: '0.5rem' }}>
            What if my payment succeeds but Sticks are not added?
          </h3>
          <p style={{ color: 'var(--doc-text-2)', fontSize: '0.95rem' }}>
            Refresh your wallet. If the issue persists, contact SpreadB Support with your payment reference number.
          </p>
        </div>
      </div>
    </>
  );
}
