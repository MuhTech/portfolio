import {useEffect, useRef, useState, type FormEvent} from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import {
  ACTIVE_SOCIAL_LINKS,
  CONTACT_FORM_CONFIG,
  SITE_INFO,
  type SocialLinkItem,
} from '../data/portfolioData';
import {useScrollReveal} from '../hooks/useScrollReveal';

interface ContactSectionProps {
  inquiryRequest: {
    subject: string;
    token: number;
  };
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitOutcome = 'idle' | 'sent' | 'mailto_ready';

function renderSocialIcon(id: SocialLinkItem['id']) {
  switch (id) {
    case 'email':
      return <Mail className="h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />;
    case 'whatsapp':
      return <MessageCircle className="h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />;
    case 'github':
      return <Github className="h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className="h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />;
    case 'instagram':
      return <Instagram className="h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />;
  }
}

function buildMailtoHref(data: FormState): string {
  const body = `Hi Muharami,\n\n${data.message.trim()}\n\n—\n${data.name.trim()}\n${data.email.trim()}`;
  const params = new URLSearchParams({
    subject: data.subject.trim(),
    body,
  });
  return `mailto:${SITE_INFO.email}?${params.toString().replace(/\+/g, '%20')}`;
}

export function ContactSection({inquiryRequest}: ContactSectionProps) {
  const {ref, isVisible} = useScrollReveal<HTMLElement>();
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    subject: inquiryRequest.subject,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitOutcome, setSubmitOutcome] = useState<SubmitOutcome>('idle');
  const [submittedSnapshot, setSubmittedSnapshot] = useState<FormState | null>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const copyTimerRef = useRef<number | null>(null);
  const hasRemoteEndpoint = Boolean(CONTACT_FORM_CONFIG.endpoint);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (inquiryRequest.token > 0 && inquiryRequest.subject) {
      setFormData((prev) => ({...prev, subject: inquiryRequest.subject}));
      setSubmittedSnapshot(null);
      setSubmitOutcome('idle');
      setSubmitError('');
      setCopyStatus('idle');
      setErrors((prev) => ({...prev, subject: undefined}));
    }
  }, [inquiryRequest]);

  const validate = (data: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim() || !emailPattern.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.subject.trim()) {
      nextErrors.subject = 'Please add a subject for your inquiry.';
    }
    if (!data.message.trim() || data.message.trim().length < 15) {
      nextErrors.message = 'Please include at least a short message (15+ characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError('');
    const validationErrors = validate(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };

    if (hasRemoteEndpoint) {
      setIsSubmitting(true);
      try {
        const response = await fetch(CONTACT_FORM_CONFIG.endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error('Delivery failed');
        }

        setSubmittedSnapshot(payload);
        setSubmitOutcome('sent');
        setFormData({name: '', email: '', subject: '', message: ''});
        setCopyStatus('idle');
      } catch {
        setSubmitError(
          `Message could not be sent right now. Please try again or email directly at ${SITE_INFO.email}.`
        );
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    // No external form endpoint configured: prepare a real pre-filled email draft via mailto:
    setSubmittedSnapshot(payload);
    setSubmitOutcome('mailto_ready');
    setFormData({name: '', email: '', subject: '', message: ''});
    setCopyStatus('idle');
  };

  const handleCopySummary = async () => {
    if (!submittedSnapshot) return;
    const summaryText = `Name: ${submittedSnapshot.name}\nEmail: ${submittedSnapshot.email}\nSubject: ${submittedSnapshot.subject}\n\n${submittedSnapshot.message}`;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopyStatus('copied');
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopyStatus('idle');
        copyTimerRef.current = null;
      }, 2500);
    } catch {
      setCopyStatus('error');
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      aria-labelledby="contact-heading"
      className={`reveal-section border-t border-[#F5F3EF]/[0.07] bg-[#0B0B0D] py-20 md:py-28 ${
        isVisible ? '' : 'is-pending'
      }`}
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Intro & Verified Contact Channels */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#C9A45C]">06. Contact</p>
            <h2
              id="contact-heading"
              className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#F5F3EF]"
            >
              Let&apos;s build something{' '}
              <em className="text-gold-gradient font-normal italic">remarkable.</em>
            </h2>

            <p className="mt-5 max-w-[44ch] text-[15px] leading-[1.7] text-[#A1A1AA]">
              {SITE_INFO.availabilityNote} Share a brief overview of your project, role, or partnership idea.
            </p>

            <div className="mt-10 divide-y divide-[#F5F3EF]/[0.08] border-t border-b border-[#F5F3EF]/[0.08]">
              {ACTIVE_SOCIAL_LINKS.map((link) => {
                const isExternal = link.href.startsWith('http');
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="group flex min-h-[56px] items-center justify-between gap-4 py-3.5 transition-colors hover:text-[#C9A45C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
                  >
                    <span className="flex items-center gap-3.5">
                      {renderSocialIcon(link.id)}
                      <span className="flex flex-col">
                        <span className="text-sm font-medium text-[#F5F3EF] transition-colors group-hover:text-[#E2C686]">
                          {link.label}
                        </span>
                        <span className="text-xs text-[#A1A1AA]">{link.displayValue}</span>
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#A1A1AA] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C9A45C]"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[#F5F3EF]/[0.09] bg-[#151519] p-6 sm:p-8 md:p-10">
              {submittedSnapshot && submitOutcome !== 'idle' ? (
                <div className="py-6" role="status" aria-live="polite">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-sm border border-[#C9A45C]/40 bg-[#C9A45C]/10 text-[#C9A45C]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-medium text-[#F5F3EF] md:text-3xl">
                    {submitOutcome === 'sent'
                      ? 'Message Sent Successfully'
                      : 'Ready to Send Your Email'}
                  </h3>

                  <p className="mt-3 max-w-[54ch] text-[15px] leading-[1.7] text-[#A1A1AA]">
                    {submitOutcome === 'sent' ? (
                      <>
                        Thank you, <span className="text-[#F5F3EF]">{submittedSnapshot.name}</span>.
                        Your message has been delivered and I will get back to you at{' '}
                        <span className="text-[#F5F3EF]">{submittedSnapshot.email}</span>.
                      </>
                    ) : (
                      <>
                        Thank you, <span className="text-[#F5F3EF]">{submittedSnapshot.name}</span>.
                        Open your email app below to send this pre-filled message directly to{' '}
                        <span className="text-[#F5F3EF]">{SITE_INFO.email}</span>, or copy it to
                        send via your preferred client.
                      </>
                    )}
                  </p>

                  <div className="mt-6 rounded-sm border border-[#F5F3EF]/[0.08] bg-[#0B0B0D] p-5 text-sm leading-[1.7] text-[#A1A1AA]">
                    <p>
                      <span className="text-[#F5F3EF]">Subject:</span> {submittedSnapshot.subject}
                    </p>
                    <p>
                      <span className="text-[#F5F3EF]">Reply to:</span> {submittedSnapshot.email}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    {submitOutcome === 'mailto_ready' && (
                      <a
                        href={buildMailtoHref(submittedSnapshot)}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#C9A45C] px-5 py-2.5 text-sm font-semibold text-[#0B0B0D] transition-colors hover:bg-[#E2C686]"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Open in Email App</span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className={`inline-flex min-h-[44px] items-center gap-2 rounded-sm px-5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                        submitOutcome === 'sent'
                          ? 'bg-[#C9A45C] font-semibold text-[#0B0B0D] hover:bg-[#E2C686]'
                          : 'border border-[#F5F3EF]/20 text-[#F5F3EF] hover:border-[#C9A45C] hover:text-[#C9A45C]'
                      }`}
                    >
                      {copyStatus === 'copied' ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>Copied Summary</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedSnapshot(null);
                        setSubmitOutcome('idle');
                        setCopyStatus('idle');
                      }}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#F5F3EF]/20 px-5 py-2.5 text-sm font-medium text-[#F5F3EF] transition-colors hover:border-[#C9A45C] hover:text-[#C9A45C] cursor-pointer"
                    >
                      <span>Write Another Message</span>
                    </button>
                  </div>

                  {copyStatus === 'error' && (
                    <p className="mt-3 text-xs text-red-300" role="alert">
                      Clipboard access was blocked by your browser. Please select and copy your
                      details manually.
                    </p>
                  )}
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-xs font-medium tracking-[0.03em] text-[#F5F3EF]"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData((prev) => ({...prev, name: e.target.value}));
                          if (errors.name) setErrors((prev) => ({...prev, name: undefined}));
                        }}
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={`min-h-[46px] w-full rounded-sm border bg-[#0B0B0D] px-4 py-3 text-sm text-[#F5F3EF] placeholder-[#A1A1AA]/80 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A45C] ${
                          errors.name
                            ? 'border-red-400/70'
                            : 'border-[#F5F3EF]/12 focus-visible:border-[#C9A45C]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-2 flex items-center gap-1.5 text-xs text-red-300"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-xs font-medium tracking-[0.03em] text-[#F5F3EF]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData((prev) => ({...prev, email: e.target.value}));
                          if (errors.email) setErrors((prev) => ({...prev, email: undefined}));
                        }}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={`min-h-[46px] w-full rounded-sm border bg-[#0B0B0D] px-4 py-3 text-sm text-[#F5F3EF] placeholder-[#A1A1AA]/80 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A45C] ${
                          errors.email
                            ? 'border-red-400/70'
                            : 'border-[#F5F3EF]/12 focus-visible:border-[#C9A45C]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-2 flex items-center gap-1.5 text-xs text-red-300"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-2 block text-xs font-medium tracking-[0.03em] text-[#F5F3EF]"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => {
                        setFormData((prev) => ({...prev, subject: e.target.value}));
                        if (errors.subject) setErrors((prev) => ({...prev, subject: undefined}));
                      }}
                      placeholder="Website project, brand identity, remote role, or collaboration"
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      className={`min-h-[46px] w-full rounded-sm border bg-[#0B0B0D] px-4 py-3 text-sm text-[#F5F3EF] placeholder-[#A1A1AA]/80 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A45C] ${
                        errors.subject
                          ? 'border-red-400/70'
                          : 'border-[#F5F3EF]/12 focus-visible:border-[#C9A45C]'
                      }`}
                    />
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        role="alert"
                        className="mt-2 flex items-center gap-1.5 text-xs text-red-300"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-xs font-medium tracking-[0.03em] text-[#F5F3EF]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData((prev) => ({...prev, message: e.target.value}));
                        if (errors.message) setErrors((prev) => ({...prev, message: undefined}));
                      }}
                      placeholder="Tell me about your goals, timeline, and what you would like to create together."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`w-full resize-y rounded-sm border bg-[#0B0B0D] px-4 py-3 text-sm leading-[1.65] text-[#F5F3EF] placeholder-[#A1A1AA]/80 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A45C] ${
                        errors.message
                          ? 'border-red-400/70'
                          : 'border-[#F5F3EF]/12 focus-visible:border-[#C9A45C]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-2 flex items-center gap-1.5 text-xs text-red-300"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <p
                      className="flex items-start gap-2 rounded-sm border border-red-400/40 bg-red-950/30 p-3.5 text-xs leading-[1.6] text-red-200"
                      role="alert"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{submitError}</span>
                    </p>
                  )}

                  <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#C9A45C] px-7 py-3 text-sm font-semibold text-[#0B0B0D] transition-colors hover:bg-[#E2C686] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151519] disabled:opacity-70 cursor-pointer"
                    >
                      <span>
                        {isSubmitting
                          ? 'Sending Message...'
                          : hasRemoteEndpoint
                            ? 'Send Message'
                            : 'Prepare Message'}
                      </span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <p className="text-xs text-[#A1A1AA]">
                      {hasRemoteEndpoint
                        ? 'Direct message delivery enabled'
                        : 'Prepares a direct email draft to muharamikapera@gmail.com'}
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
