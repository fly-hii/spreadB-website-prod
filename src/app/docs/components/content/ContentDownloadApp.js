'use client';
import React from 'react';
import Link from 'next/link';
import { H1, H2, Steps, Callout, CompareTable } from './DocPrimitives';

export default function ContentDownloadApp() {
  return (
    <>
      <H1 id="download-app">Download Mobile App</H1>
      <p className="doc-lead">
        Get the latest version of the SpreadB mobile application for your iOS or Android device. Follow these official links to ensure a secure, verified download.
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.5rem',
        margin: '2rem 0'
      }}>
        {/* Apple App Store Card */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 100%)',
          border: '1px solid rgba(226, 232, 240, 0.12)',
          borderRadius: '16px',
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.2)',
          backdropFilter: 'blur(4px)'
        }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '16px',
            background: 'rgba(255, 255, 255, 0.05)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1rem',
            border: '1px solid rgba(255, 255, 255, 0.08)'
          }}>
            <svg viewBox="0 0 384 512" width="28" height="34" fill="var(--doc-text-1)">
              <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-48-19.1-77.5-19.1-38.3 0-81.2 23.3-101 57.3-41.9 72.4-10.7 180.1 29.8 238.4 20 28.8 43.5 60.6 74.3 59.5 30.1-1.2 41.5-19.1 77.5-19.1 35.8 0 46.5 19.1 77.5 18.4 31.5-.6 52.2-28.8 71.9-57.3 22.7-33 32-65 32.5-66.6-.8-.3-62.9-24.2-63.5-97.3zM276.7 84.3c15.4-19 25.8-45 22.9-71-23.3 1-52.4 16.2-69 35.8-14.7 17.1-27.6 43.8-23.7 69.6 26.2 2 54.2-15.4 69.8-34.4z"/>
            </svg>
          </div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--doc-text-1)', marginBottom: '0.5rem' }}>
            Apple App Store (iOS)
          </h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--doc-text-3)', marginBottom: '1.5rem', lineHeight: '1.5', flexGrow: 1 }}>
            Install SpreadB on your iPhone or iPad. Recommended for the best performance, security, and automatic updates.
          </p>
          <a
            href="https://apps.apple.com/in/app/spreadb/id6763773938"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: '#E8734A',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '8px',
              padding: '0.6rem 1.2rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              textDecoration: 'none',
              color: '#ffffff',
              transition: 'transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'scale(1.03)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.5)';
              e.currentTarget.style.boxShadow = '0 0 15px rgba(255, 255, 255, 0.1)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <svg viewBox="0 0 384 512" width="20" height="24" fill="#ffffff">
              <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-48-19.1-77.5-19.1-38.3 0-81.2 23.3-101 57.3-41.9 72.4-10.7 180.1 29.8 238.4 20 28.8 43.5 60.6 74.3 59.5 30.1-1.2 41.5-19.1 77.5-19.1 35.8 0 46.5 19.1 77.5 18.4 31.5-.6 52.2-28.8 71.9-57.3 22.7-33 32-65 32.5-66.6-.8-.3-62.9-24.2-63.5-97.3zM276.7 84.3c15.4-19 25.8-45 22.9-71-23.3 1-52.4 16.2-69 35.8-14.7 17.1-27.6 43.8-23.7 69.6 26.2 2 54.2-15.4 69.8-34.4z"/>
            </svg>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'rgba(255, 255, 255, 0.8)' }}>Download on the</div>
              <div style={{ fontSize: '1rem', fontWeight: '600', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>App Store</div>
            </div>
          </a>
        </div>

        {/* Google Play Store Card */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 100%)',
          border: '1px solid rgba(226, 232, 240, 0.12)',
          borderRadius: '16px',
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.2)',
          backdropFilter: 'blur(4px)'
        }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '16px',
            background: 'rgba(255, 255, 255, 0.05)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1rem',
            border: '1px solid rgba(255, 255, 255, 0.08)'
          }}>
            <svg viewBox="0 0 512 512" width="28" height="34">
              <defs>
                <linearGradient id="playRed" x1="50.6%" y1="12.4%" x2="25%" y2="50.8%">
                  <stop offset="0%" stopColor="#FF3A44"/>
                  <stop offset="100%" stopColor="#C11130"/>
                </linearGradient>
                <linearGradient id="playBlue" x1="0%" y1="50%" x2="70%" y2="50%">
                  <stop offset="0%" stopColor="#00A0FF"/>
                  <stop offset="100%" stopColor="#0064FF"/>
                </linearGradient>
                <linearGradient id="playGreen" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#00E676"/>
                  <stop offset="100%" stopColor="#00B0FF"/>
                </linearGradient>
                <linearGradient id="playYellow" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#FFD600"/>
                  <stop offset="100%" stopColor="#FFA000"/>
                </linearGradient>
              </defs>
              <path d="M47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0z" fill="url(#playBlue)"/>
              <path d="M385.4 337.8L104.6 499l220.7-220.7 60.1 59.5z" fill="url(#playGreen)"/>
              <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1z" fill="url(#playYellow)"/>
              <path d="M472.2 225.6l-58 33.2-60.7-60.7 60.7-60.7 58 33.2c15 8.6 23.8 22.5 23.8 38.2 0 15.7-8.8 29.6-23.8 38.2z" fill="url(#playRed)"/>
            </svg>
          </div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--doc-text-1)', marginBottom: '0.5rem' }}>
            Google Play Store (Android)
          </h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--doc-text-3)', marginBottom: '1.5rem', lineHeight: '1.5', flexGrow: 1 }}>
            Download SpreadB on any compatible Android smartphone. Ensures background push alerts and automatic builds update.
          </p>
          <a
            href="https://play.google.com/store/apps/details?id=com.spreadb.mobile&hl=en_IN"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: '#E8734A',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '8px',
              padding: '0.6rem 1.2rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              textDecoration: 'none',
              color: '#ffffff',
              transition: 'transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'scale(1.03)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.5)';
              e.currentTarget.style.boxShadow = '0 0 15px rgba(255, 255, 255, 0.1)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <svg viewBox="0 0 512 512" width="20" height="24" fill="#ffffff">
              <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58 33.2-60.7-60.7 60.7-60.7 58 33.2c15 8.6 23.8 22.5 23.8 38.2 0 15.7-8.8 29.6-23.8 38.2zM385.4 337.8L104.6 499l220.7-220.7 60.1 59.5z"/>
            </svg>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'rgba(255, 255, 255, 0.8)' }}>GET IT ON</div>
              <div style={{ fontSize: '1rem', fontWeight: '600', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>Google Play</div>
            </div>
          </a>
        </div>
      </div>

      <H2 id="device-specifications">Minimum System Requirements</H2>
      <CompareTable
        headers={['Platform', 'Operating System', 'Free Space Required']}
        rows={[
          ['iOS (iPhone / iPad)', 'iOS 15.0 or later', '250 MB'],
          ['Android (Phone / Tablet)', 'Android 8.0 or later', '200 MB']
        ]}
      />

      <H2 id="how-to-start">Getting Started</H2>
      <Steps steps={[
        { title: 'Download the app', desc: 'Tap one of the badges above corresponding to your device.' },
        { title: 'Launch & Verify', desc: 'Open the app, enter your email, and verify your identity using the email OTP code.' },
        { title: 'Select Your Role', desc: 'Choose between Brand Owner or Influencer to initialize your personalized dashboard.' },
      ]} />

      <Callout type="info" title="Verification & Security">
        SpreadB uses secure email-based OTP verification. Ensure you have access to your registered email address to complete your login on the mobile app.
      </Callout>
    </>
  );
}
