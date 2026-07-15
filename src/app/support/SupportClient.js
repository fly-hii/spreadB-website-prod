'use client';

import { useState } from 'react';
import './support.css';

export default function SupportClient() {
  const [activeTab, setActiveTab] = useState('brand');
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'influencer',
    subject: '',
    message: ''
  });

  const brandFaqs = [
    {
      q: "How does SpreadB verify influencers?",
      a: "We pre-screen and audit influencer profiles during registration. We check follower counts, audience authenticity, engagement rates, and niche relevance across platforms like Instagram, YouTube, and TikTok to ensure brands only collaborate with authentic creators."
    },
    {
      q: "What are 'Sticks' and how are they used?",
      a: "<strong>Sticks</strong> are the native utility currency of SpreadB. While creators use them to boost applications, brands can use Sticks to boost campaign visibility, publish premium priority listings, and access advanced filter diagnostics to pinpoint the absolute best match for their campaigns."
    },
    {
      q: "How do digital collaboration agreements protect my brand?",
      a: "Once you approve an influencer's application, a digital contract is automatically initialized. This legal-grade agreement locks in deliverables, target platforms, payment schedules, and usage rights. Both parties must accept these terms in-app before work begins."
    },
    {
      q: "How does the payment structure and escrow work?",
      a: "All financial transactions are securely processed through our PCI DSS-compliant secure payment gateway. Funds are securely tracked, and payouts are only released to the influencer's wallet once you inspect and approve the submitted content deliverables."
    }
  ];

  const influencerFaqs = [
    {
      q: "How do I apply for brand campaigns?",
      a: "Browse the campaign feed, select campaigns matching your niche, and tap 'Apply'. You can write a custom proposal, attach engagement metrics, and use <strong>Sticks</strong> to highlight your application so it sits at the very top of the brand owner's review list."
    },
    {
      q: "What is the in-app wallet and how do I withdraw earnings?",
      a: "Your in-app wallet displays active, pending, and cleared earnings. Once a brand owner approves your campaign submissions, funds transfer directly to your wallet. You can securely set up bank details and initiate payouts instantly via OTP verification."
    },
    {
      q: "What deliverables can I upload as proof-of-work?",
      a: "SpreadB supports a wide range of deliverables including image mockups, raw video uploads (MP4, MOV), documents (PDFs), or direct links to published posts (Instagram Reels, YouTube videos, TikToks). All items are sent directly to the brand for quick validation."
    },
    {
      q: "How can I earn additional Sticks?",
      a: "You receive 100 free Sticks as a welcome bonus when creating your profile. You can earn additional Sticks by completing platform milestones, maintaining a 5-star feedback rating on campaigns, or purchasing bundle packages in the wallet screen."
    }
  ];

  const faqs = activeTab === 'brand' ? brandFaqs : influencerFaqs;

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setFormLoading(true);
    // Simulate API call
    setTimeout(() => {
      setFormLoading(false);
      setFormSubmitted(true);
    }, 1200);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      role: 'influencer',
      subject: '',
      message: ''
    });
    setFormSubmitted(false);
  };

  return (
    <div className="support-main">
      {/* Hero Banner */}
      <section className="legal-hero">
        <div className="legal-hero-orb legal-hero-orb-1"></div>
        <div className="legal-hero-orb legal-hero-orb-2"></div>
        <div className="legal-hero-particle lp-1"></div>
        <div className="legal-hero-particle lp-2"></div>
        <div className="legal-hero-particle lp-3"></div>
        <div className="container legal-hero-content">
          <div className="legal-hero-badge">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
            </svg>
            Help Center
          </div>
          <h1 className="legal-hero-title">How Can We Help?</h1>
          <p className="legal-hero-subtitle">Get answers, learn tips, or contact our support team. We're here to help you grow.</p>
          <div className="legal-hero-meta">
            <span>Customer Care Available 24/7</span>
            <span className="legal-hero-divider">·</span>
            <span>Instant AI Resolution</span>
          </div>
        </div>
        <div className="legal-hero-curve">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="var(--background)"/>
          </svg>
        </div>
      </section>

      {/* Main Support Grid */}
      <div className="container animate-fade-in">
        <div className="support-grid">
          
          {/* Left Side: FAQs */}
          <div className="faq-section">
            <h2 className="faq-title">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>
              </svg>
              Frequently Asked Questions
            </h2>

            {/* Role Switcher Tabs */}
            <div className="faq-tabs">
              <button 
                id="tab-brand"
                className={`faq-tab-btn ${activeTab === 'brand' ? 'active' : ''}`}
                onClick={() => { setActiveTab('brand'); setOpenFaqIndex(null); }}
              >
                For Brands &amp; Businesses
              </button>
              <button 
                id="tab-influencer"
                className={`faq-tab-btn ${activeTab === 'influencer' ? 'active' : ''}`}
                onClick={() => { setActiveTab('influencer'); setOpenFaqIndex(null); }}
              >
                For Content Creators
              </button>
            </div>

            {/* Accordion list */}
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div 
                  key={index} 
                  className={`faq-item ${openFaqIndex === index ? 'open' : ''}`}
                >
                  <button 
                    id={`faq-btn-${activeTab}-${index}`}
                    className="faq-question-btn"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={openFaqIndex === index}
                  >
                    <span>{faq.q}</span>
                    <span className="faq-icon-wrap">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9"/>
                      </svg>
                    </span>
                  </button>
                  <div className="faq-answer-container">
                    <div 
                      className="faq-answer" 
                      dangerouslySetInnerHTML={{ __html: faq.a }} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="contact-section">
            <h2 className="contact-title">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
              </svg>
              Send a Message
            </h2>

            {!formSubmitted ? (
              <form onSubmit={handleFormSubmit} className="support-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="input-name">Full Name</label>
                    <input 
                      type="text" 
                      id="input-name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="form-input" 
                      placeholder="Ganesh Datti" 
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="input-email">Email Address</label>
                    <input 
                      type="email" 
                      id="input-email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="form-input" 
                      placeholder="ganesh@spreadb.com" 
                      required 
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="select-role">I am a...</label>
                    <select 
                      id="select-role" 
                      name="role"
                      value={formData.role}
                      onChange={handleInputChange}
                      className="form-select"
                    >
                      <option value="influencer">Content Creator / Influencer</option>
                      <option value="brand">Brand Owner / Representative</option>
                      <option value="other">Other / General Inquiry</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="input-subject">Subject</label>
                    <input 
                      type="text" 
                      id="input-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="form-input" 
                      placeholder="Wallet Withdrawals" 
                      required 
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="textarea-message">Your Message</label>
                  <textarea 
                    id="textarea-message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="form-textarea" 
                    placeholder="Describe your issue or question in detail..." 
                    required
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  id="btn-submit-support"
                  className="submit-btn"
                  disabled={formLoading}
                >
                  {formLoading ? (
                    'Sending Message...'
                  ) : (
                    <>
                      <span>Submit Request</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                      </svg>
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="form-success-card">
                <div className="success-icon-wrap">
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out, {formData.name.split(' ')[0]}. Our support agents have received your request and will contact you via email at {formData.email} within 24 hours.</p>
                <button 
                  id="btn-reset-form"
                  className="btn btn-secondary" 
                  onClick={resetForm}
                  style={{ marginTop: '1.5rem', borderRadius: '12px' }}
                >
                  Send Another Message
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Support Direct Contacts Section */}
        <div className="support-info-cards">
          
          {/* Card 1: Email */}
          <div className="info-card">
            <div className="info-card-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <div className="info-card-content">
              <h4>Direct Support Email</h4>
              <p>Prefer writing directly from your email client? Message us anytime. We response in less than 24 hours.</p>
              <a href="mailto:support@spreadb.com" className="info-card-link" id="link-direct-email">
                support@spreadb.com
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Card 2: Mobile App AI Customer Support */}
          <div className="info-card">
            <div className="info-card-icon" style={{ background: 'var(--accent-light)', color: 'var(--accent)' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>
              </svg>
            </div>
            <div className="info-card-content">
              <h4>In-App AI Chat Support</h4>
              <p>Get instant answers regarding campaigns, budgets, and Sticks inside the SpreadB mobile app via our AI customer agent.</p>
              <span className="info-card-link" style={{ color: 'var(--accent)', cursor: 'default' }}>
                Open Mobile App &gt; Support
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
