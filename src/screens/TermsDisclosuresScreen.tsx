import React, { useState } from 'react';
import { AppShell, MaterialIcon } from '../components/Shell';
import { useApp } from '../context/AppContext';

const DISCLOSURES = [
  {
    title: 'Card Service & Issuer Information',
    defaultOpen: true,
    body: 'The Pi Network Virtual Card is a proposed digital payment card. Licensed issuer and card network partner details are to be confirmed and will be displayed here prior to live issuance.',
  },
  {
    title: 'Wallet Connection & Funding',
    defaultOpen: false,
    body: 'Connecting your Pi Wallet links your Pioneer identity. Supported funding methods, currency conversion mechanics, and settlement rules will be disclosed before any funding action.',
  },
  {
    title: 'Fees, Limits & Restrictions',
    defaultOpen: false,
    body: 'Applicable issuance, maintenance, foreign exchange fees, and daily/monthly spending limits are subject to confirmation by the card issuer and local regulations.',
  },
  {
    title: 'Privacy & Data Processing',
    defaultOpen: false,
    body: 'Application data is processed solely for eligibility, compliance, and card servicing in accordance with Pi Network privacy standards. This prototype does not store real personal data.',
  },
];

export const TermsDisclosuresScreen: React.FC = () => {
  const { navigate, termsAccepted, setTermsAccepted, privacyAccepted, setPrivacyAccepted } =
    useApp();
  const [showError, setShowError] = useState(false);

  const handleContinue = () => {
    if (!termsAccepted || !privacyAccepted) {
      setShowError(true);
      return;
    }
    setShowError(false);
    navigate('application');
  };

  const header = (
    <header className="sticky top-0 z-30 bg-pi-purple text-light-on-primary px-4 py-3 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => navigate('wallet')}
          aria-label="Back to Wallet Connection"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full hover:bg-pi-purple-dark transition-colors duration-100"
        >
          <MaterialIcon name="arrow_back" />
        </button>
        <h1 className="font-headline text-title-lg text-light-on-primary">
          Terms &amp; Disclosures
        </h1>
      </div>
      <span className="font-label text-label-md text-pi-gold whitespace-nowrap">Step 3 of 4</span>
    </header>
  );

  return (
    <AppShell header={header}>
      <section className="flex flex-col gap-1.5">
        <h2 className="font-headline text-headline-md text-light-on-surface">
          Review Before Applying
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
          Please read the proposed service disclosures below. Final issuer, fee, and regional terms
          will be confirmed prior to live launch.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        <section className="md:col-span-7 flex flex-col gap-2.5">
          {DISCLOSURES.map((item) => (
            <details
              key={item.title}
              open={item.defaultOpen}
              className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4"
            >
              <summary className="font-title text-title-md text-light-on-surface cursor-pointer flex items-center justify-between list-none gap-2">
                <span>{item.title}</span>
                <MaterialIcon
                  name="expand_more"
                  className="text-[20px] text-light-primary transition-transform duration-150 group-open:rotate-180 shrink-0"
                />
              </summary>
              <p className="mt-2.5 font-body text-body-sm text-light-on-surface-variant">
                {item.body}
              </p>
            </details>
          ))}
        </section>

        <div className="md:col-span-5 md:sticky md:top-20 flex flex-col gap-4">
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-3">
            <label className="flex items-start gap-3 cursor-pointer min-h-[44px]">
              <input
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => {
                  setTermsAccepted(e.target.checked);
                  if (e.target.checked && privacyAccepted) setShowError(false);
                }}
                className="mt-0.5 w-5 h-5 rounded-sm border-light-outline text-light-primary focus:ring-light-primary shrink-0"
              />
              <span className="font-body text-body-sm text-light-on-surface">
                I have read and agree to the proposed Virtual Card Terms &amp; Disclosures.
              </span>
            </label>
            <label className="flex items-start gap-3 cursor-pointer min-h-[44px]">
              <input
                type="checkbox"
                checked={privacyAccepted}
                onChange={(e) => {
                  setPrivacyAccepted(e.target.checked);
                  if (termsAccepted && e.target.checked) setShowError(false);
                }}
                className="mt-0.5 w-5 h-5 rounded-sm border-light-outline text-light-primary focus:ring-light-primary shrink-0"
              />
              <span className="font-body text-body-sm text-light-on-surface">
                I consent to simulated data processing for this prototype demonstration.
              </span>
            </label>
            {showError && (
              <p role="alert" className="font-body text-body-sm text-light-error">
                Please accept both checkboxes above to continue.
              </p>
            )}
          </section>

          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={handleContinue}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-md bg-light-primary text-light-on-primary font-label hover:bg-pi-purple-dark transition-colors duration-100 whitespace-nowrap"
            >
              <span className="text-label-lg">Accept &amp; Continue</span>
              <MaterialIcon name="arrow_forward" className="text-[18px]" />
            </button>
            <button
              type="button"
              onClick={() => navigate('wallet')}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label hover:bg-light-surface-container-low transition-colors duration-100 whitespace-nowrap"
            >
              <span className="text-label-lg">Back</span>
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
};
