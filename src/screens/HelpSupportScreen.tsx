import React, { useEffect, useState } from 'react';
import { AppShell, MaterialIcon } from '../components/Shell';
import { useApp } from '../context/AppContext';
import { FAQS } from '../data/mockData';

export const HelpSupportScreen: React.FC = () => {
  const { navigate, supportTab, setSupportTab, initialReportTopic, showToast } = useApp();

  const [faqSearch, setFaqSearch] = useState('');
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportTopic, setReportTopic] = useState(initialReportTopic);
  const [reportText, setReportText] = useState('');

  useEffect(() => {
    setReportTopic(initialReportTopic);
  }, [initialReportTopic]);

  const q = faqSearch.trim().toLowerCase();
  const filteredFaqs = FAQS.filter(
    (item) =>
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q)
  );

  const submitReport = () => {
    setReportModalOpen(false);
    setReportText('');
    showToast('Mock support report submitted');
  };

  const header = (
    <header className="sticky top-0 z-30 bg-pi-purple text-light-on-primary px-4 py-3 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => navigate('dashboard')}
          aria-label="Back to Dashboard"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full hover:bg-pi-purple-dark transition-colors duration-100"
        >
          <MaterialIcon name="arrow_back" />
        </button>
        <h1 className="font-headline text-title-lg text-light-on-primary">Help &amp; Support</h1>
      </div>
    </header>
  );

  return (
    <AppShell header={header} bottomNavMode="card">
      <div className="w-full flex flex-col gap-4">
        {/* Tab Switcher */}
        <div className="max-w-md grid grid-cols-2 gap-1 p-1 rounded-md bg-light-surface-container border border-light-outline-variant">
          <button
            type="button"
            onClick={() => setSupportTab('faq')}
            className={`min-h-[40px] rounded-sm font-label text-label-md transition-colors duration-100 whitespace-nowrap ${
              supportTab === 'faq'
                ? 'bg-light-primary text-light-on-primary'
                : 'text-light-on-surface hover:bg-light-surface-container-low'
            }`}
          >
            FAQs &amp; Support
          </button>
          <button
            type="button"
            onClick={() => setSupportTab('states')}
            className={`min-h-[40px] rounded-sm font-label text-label-md transition-colors duration-100 whitespace-nowrap ${
              supportTab === 'states'
                ? 'bg-light-primary text-light-on-primary'
                : 'text-light-on-surface hover:bg-light-surface-container-low'
            }`}
          >
            Error &amp; Empty States
          </button>
        </div>

        {/* TAB 1: FAQs & Support */}
        {supportTab === 'faq' ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
            <div className="md:col-span-7 flex flex-col gap-4">
              <div className="relative flex items-center">
                <MaterialIcon
                  name="search"
                  className="text-[20px] text-light-on-surface-variant absolute left-3 pointer-events-none"
                />
                <input
                  type="search"
                  value={faqSearch}
                  onChange={(e) => setFaqSearch(e.target.value)}
                  placeholder="Search help articles"
                  aria-label="Search help articles"
                  className="w-full min-h-[44px] pl-10 pr-3.5 py-2 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                />
              </div>

              <section className="flex flex-col gap-2">
                <h2 className="font-headline text-title-md text-light-on-surface">
                  Frequently Asked Questions
                </h2>

                {filteredFaqs.length > 0 ? (
                  filteredFaqs.map((item) => (
                    <details
                      key={item.id}
                      className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3.5"
                    >
                      <summary className="font-title text-title-md text-light-on-surface cursor-pointer flex items-center justify-between list-none gap-2">
                        <span>{item.question}</span>
                        <MaterialIcon
                          name="expand_more"
                          className="text-[20px] text-light-primary transition-transform duration-150 group-open:rotate-180 shrink-0"
                        />
                      </summary>
                      <p className="mt-2 font-body text-body-sm text-light-on-surface-variant">
                        {item.answer}
                      </p>
                    </details>
                  ))
                ) : (
                  <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 text-center flex flex-col items-center gap-1.5">
                    <MaterialIcon
                      name="search_off"
                      className="text-[26px] text-light-on-surface-variant"
                    />
                    <p className="font-title text-title-md text-light-on-surface">
                      No matching help articles
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Try a different search term or submit a mock support report below.
                    </p>
                  </div>
                )}
              </section>
            </div>

            {/* Report a Problem CTA */}
            <section className="md:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 md:p-5 flex flex-col gap-3">
              <h3 className="font-headline text-title-md text-light-on-surface">
                Need Additional Help?
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Official support channels will be listed here once live servicing is confirmed. You
                can test submitting a mock issue report below.
              </p>
              <button
                type="button"
                onClick={() => setReportModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-md bg-light-primary text-light-on-primary font-label hover:bg-pi-purple-dark transition-colors duration-100 whitespace-nowrap"
              >
                <MaterialIcon name="report_problem" className="text-[18px]" />
                <span className="text-label-lg">Report a Problem (Mock)</span>
              </button>
            </section>
          </div>
        ) : (
          /* TAB 2: Critical Error & Empty States Gallery */
          <div className="flex flex-col gap-3">
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Consistent, non-blaming fallback states for critical error, maintenance, and session
              conditions.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <MaterialIcon name="timer_off" className="text-[22px] text-light-warning" />
                  <h3 className="font-title text-title-md text-light-on-surface">
                    Session Expired
                  </h3>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Your secure card session timed out. Reauthenticate to continue viewing card
                  details.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('card-details')}
                  className="self-start font-label text-label-md text-light-primary hover:underline"
                >
                  Reauthenticate
                </button>
              </div>

              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <MaterialIcon name="wifi_off" className="text-[22px] text-light-error" />
                  <h3 className="font-title text-title-md text-light-on-surface">
                    Network Unavailable
                  </h3>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  We could not reach the service. Check your connection and try again.
                </p>
                <button
                  type="button"
                  onClick={() => setSupportTab('faq')}
                  className="self-start font-label text-label-md text-light-primary hover:underline"
                >
                  Retry
                </button>
              </div>

              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <MaterialIcon name="engineering" className="text-[22px] text-light-primary" />
                  <h3 className="font-title text-title-md text-light-on-surface">
                    Scheduled Maintenance
                  </h3>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Virtual Card services are temporarily undergoing maintenance. Your card remains
                  safe.
                </p>
              </div>

              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <MaterialIcon name="block" className="text-[22px] text-light-error" />
                  <h3 className="font-title text-title-md text-light-on-surface">
                    Card Suspended
                  </h3>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  This virtual card is currently suspended. Contact support to review account
                  status.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Report a Problem Modal */}
      {reportModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-on-surface/50 flex items-end sm:items-center justify-center p-4"
          onClick={() => setReportModalOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-light-surface-container-lowest rounded-lg border border-light-outline-variant p-5 flex flex-col gap-3.5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Report a Problem
              </h2>
              <button
                type="button"
                onClick={() => setReportModalOpen(false)}
                aria-label="Close"
                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-light-surface-container"
              >
                <MaterialIcon name="close" className="text-[20px]" />
              </button>
            </div>
            <select
              value={reportTopic}
              onChange={(e) => setReportTopic(e.target.value)}
              aria-label="Select issue category"
              className="w-full min-h-[44px] px-3 py-2 rounded-md bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            >
              <option value="Transaction issue">Transaction issue</option>
              <option value="Wallet connection issue">Wallet connection issue</option>
              <option value="Card access / reveal issue">Card access / reveal issue</option>
              <option value="Application status question">Application status question</option>
            </select>
            <textarea
              rows={3}
              value={reportText}
              onChange={(e) => setReportText(e.target.value)}
              placeholder="Describe the issue (simulated)"
              className="w-full p-3 rounded-md bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
            />
            <button
              type="button"
              onClick={submitReport}
              className="min-h-[44px] px-4 py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-pi-purple-dark transition-colors duration-100"
            >
              Submit Mock Report
            </button>
          </div>
        </div>
      )}
    </AppShell>
  );
};
