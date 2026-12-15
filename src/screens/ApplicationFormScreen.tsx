import React, { useState } from 'react';
import { AppShell, MaterialIcon } from '../components/Shell';
import { useApp } from '../context/AppContext';

export const ApplicationFormScreen: React.FC = () => {
  const { navigate, applicationData, setApplicationData, submitApplication } = useApp();

  const [step, setStep] = useState<'form' | 'review'>('form');
  const [name, setName] = useState(applicationData.fullName);
  const [email, setEmail] = useState(applicationData.email);
  const [region, setRegion] = useState(applicationData.region);
  const [errName, setErrName] = useState(false);
  const [errEmail, setErrEmail] = useState(false);

  const goToReview = () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const invalidName = !trimmedName;
    const invalidEmail = !trimmedEmail || !trimmedEmail.includes('@');

    setErrName(invalidName);
    setErrEmail(invalidEmail);

    if (invalidName || invalidEmail) return;

    setApplicationData({
      fullName: trimmedName,
      email: trimmedEmail,
      region,
    });
    setStep('review');
  };

  const header = (
    <header className="sticky top-0 z-30 bg-pi-purple text-light-on-primary px-4 py-3 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => (step === 'review' ? setStep('form') : navigate('terms'))}
          aria-label="Back to Disclosures"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full hover:bg-pi-purple-dark transition-colors duration-100"
        >
          <MaterialIcon name="arrow_back" />
        </button>
        <h1 className="font-headline text-title-lg text-light-on-primary">Card Application</h1>
      </div>
      <span className="font-label text-label-md text-pi-gold whitespace-nowrap">Step 4 of 4</span>
    </header>
  );

  return (
    <AppShell header={header}>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        <div className="md:col-span-7 flex flex-col gap-4">
          {/* Progress Bar */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-primary">
                {step === 'form' ? 'Applicant Information (Simulated)' : 'Review & Confirm'}
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface-variant">
                {step === 'form' ? '50%' : '100%'}
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden">
              <div
                className={`h-full bg-pi-purple rounded-full transition-all duration-200 ${
                  step === 'form' ? 'w-1/2' : 'w-full'
                }`}
              />
            </div>
          </div>

          {step === 'form' ? (
            <form
              className="flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                goToReview();
              }}
            >
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 md:p-5 flex flex-col gap-3.5">
                <h2 className="font-headline text-title-md text-light-on-surface">
                  Personal &amp; Contact Details
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Fields shown here are for prototype demonstration. Final required fields depend on
                  the confirmed issuer.
                </p>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">Full Name</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errName && e.target.value.trim()) setErrName(false);
                    }}
                    placeholder="Enter your full name"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                  />
                  {errName && (
                    <span role="alert" className="font-body text-body-sm text-light-error">
                      Please enter your full name.
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">
                    Contact Email
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errEmail && e.target.value.includes('@')) setErrEmail(false);
                    }}
                    placeholder="you@example.com"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                  />
                  {errEmail && (
                    <span role="alert" className="font-body text-body-sm text-light-error">
                      Please enter a valid email address.
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">
                    Country / Region
                  </span>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                  >
                    <option value="Singapore (Demo)">Singapore (Demo)</option>
                    <option value="United Kingdom (Demo)">United Kingdom (Demo)</option>
                    <option value="Canada (Demo)">Canada (Demo)</option>
                  </select>
                </label>
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-md bg-light-primary text-light-on-primary font-label hover:bg-pi-purple-dark transition-colors duration-100 whitespace-nowrap"
              >
                <span className="text-label-lg">Review Application</span>
                <MaterialIcon name="arrow_forward" className="text-[18px]" />
              </button>
            </form>
          ) : (
            <section className="flex flex-col gap-4">
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 md:p-5 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-headline text-title-md text-light-on-surface">
                    Application Summary
                  </h2>
                  <button
                    type="button"
                    onClick={() => setStep('form')}
                    className="font-label text-label-md text-light-primary hover:underline"
                  >
                    Edit
                  </button>
                </div>
                <div className="divide-y divide-light-outline-variant/60 text-body-sm">
                  <div className="py-2.5 flex justify-between gap-2">
                    <span className="text-light-on-surface-variant">Pi Wallet</span>
                    <span className="font-mono text-mono-sm text-light-on-surface">
                      GD4K...9X2P (Linked)
                    </span>
                  </div>
                  <div className="py-2.5 flex justify-between gap-2">
                    <span className="text-light-on-surface-variant">Full Name</span>
                    <span className="font-label text-label-md text-light-on-surface">
                      {applicationData.fullName}
                    </span>
                  </div>
                  <div className="py-2.5 flex justify-between gap-2">
                    <span className="text-light-on-surface-variant">Email</span>
                    <span className="font-body text-body-sm text-light-on-surface">
                      {applicationData.email}
                    </span>
                  </div>
                  <div className="py-2.5 flex justify-between gap-2">
                    <span className="text-light-on-surface-variant">Region</span>
                    <span className="font-body text-body-sm text-light-on-surface">
                      {applicationData.region}
                    </span>
                  </div>
                  <div className="py-2.5 flex justify-between gap-2">
                    <span className="text-light-on-surface-variant">Disclosures</span>
                    <span className="font-label text-label-md text-light-success">Accepted</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={submitApplication}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-md bg-light-primary text-light-on-primary font-label hover:bg-pi-purple-dark transition-colors duration-100 whitespace-nowrap"
                >
                  <span className="text-label-lg">Submit Simulated Application</span>
                  <MaterialIcon name="check" className="text-[18px]" />
                </button>
                <button
                  type="button"
                  onClick={() => setStep('form')}
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label hover:bg-light-surface-container-low transition-colors duration-100 whitespace-nowrap"
                >
                  <span className="text-label-lg">Back to Edit</span>
                </button>
              </div>
            </section>
          )}
        </div>

        {/* Right Column: Application Context (Tablet & Desktop) */}
        <aside className="md:col-span-5 flex flex-col gap-4">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-3">
            <h3 className="font-headline text-title-md text-light-on-surface">
              Connected Prerequisites
            </h3>
            <div className="divide-y divide-light-outline-variant/60 text-body-sm">
              <div className="py-2.5 flex items-center justify-between gap-2">
                <span className="text-light-on-surface-variant">Eligibility Status</span>
                <span className="font-label text-label-md text-light-success">Passed</span>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-2">
                <span className="text-light-on-surface-variant">Pi Wallet</span>
                <span className="font-mono text-mono-sm text-light-on-surface">GD4K...9X2P</span>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-2">
                <span className="text-light-on-surface-variant">Terms &amp; Disclosures</span>
                <span className="font-label text-label-md text-light-success">Accepted</span>
              </div>
            </div>
          </div>

          <div
            role="alert"
            className="flex items-start gap-3 p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-on-surface"
          >
            <MaterialIcon name="shield" className="text-[20px] text-light-primary shrink-0 mt-0.5" />
            <p className="font-body text-body-sm text-light-on-surface-variant">
              This prototype does not transmit or store real personal data. Submitted details remain
              in your local preview session only.
            </p>
          </div>
        </aside>
      </div>
    </AppShell>
  );
};
