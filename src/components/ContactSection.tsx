import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Download,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioOverridesContext';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

interface ContactSectionProps {
  onOpenCv: () => void;
}

const DRAFT_STORAGE_KEY = 'saba_portfolio_contact_draft_v1';

export default function ContactSection({ onOpenCv }: ContactSectionProps) {
  const { effectiveData } = usePortfolioData();
  const { contact, profile, sectionVisibility } = effectiveData;
  const sectionNumber = sectionVisibility.education ? '08' : '07';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Brand Partnership');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.name) setName(parsed.name);
        if (parsed.email) setEmail(parsed.email);
        if (parsed.subject) setSubject(parsed.subject);
        if (parsed.message) setMessage(parsed.message);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({ name, email, subject, message }),
      );
    } catch {
      // ignore storage errors
    }
  }, [name, email, subject, message]);

  const handleCvAction = () => {
    if (profile.cvUrl && profile.cvUrl.trim().length > 0) {
      const a = document.createElement('a');
      a.href = profile.cvUrl;
      a.download = 'Saba-Shah-CV.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return;
    }
    onOpenCv();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleDownloadBrief = () => {
    const content = [
      `COLLABORATION BRIEF — ${profile.name}`,
      '----------------------------------------',
      `From: ${name}`,
      `Email: ${email}`,
      `Inquiry Type: ${subject}`,
      '',
      'Message:',
      message,
      '',
      `Prepared on: ${new Date().toLocaleString()}`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Saba-Shah-Inquiry-${name.trim().replace(/\s+/g, '-') || 'Brief'}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const hasEmail = Boolean(contact.email && contact.email.trim().length > 0);
  const hasLinkedin = Boolean(
    contact.linkedinUrl && contact.linkedinUrl.trim().length > 0,
  );
  const hasWhatsapp = Boolean(
    contact.whatsappNumber && contact.whatsappNumber.trim().length > 0,
  );

  return (
    <section
      id="contact"
      className="bg-[#0B0B0D] py-20 text-[#FAF8F5] sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index={sectionNumber}
            title={contact.heading}
            theme="dark"
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Details & Social Links */}
          <Reveal className="lg:col-span-5">
            <h3 className="font-serif text-3xl font-medium leading-snug text-[#FAF8F5] sm:text-4xl">
              {contact.headline}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-[#CFC8C0]">
              {contact.subtext}
            </p>

            <dl className="mt-9 divide-y divide-[#FAF8F5]/10 border-y border-[#FAF8F5]/10">
              <div className="flex flex-wrap items-center justify-between gap-2 py-4 sm:gap-4">
                <dt className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#C69583]">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Location</span>
                </dt>
                <dd className="text-sm text-[#FAF8F5]">{contact.location}</dd>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 py-4 sm:gap-4">
                <dt className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#C69583]">
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Email</span>
                </dt>
                <dd className="max-w-full break-all text-sm">
                  {hasEmail ? (
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-[#FAF8F5] underline decoration-[#C69583]/50 underline-offset-4 transition-colors hover:text-[#C69583]"
                    >
                      {contact.email}
                    </a>
                  ) : (
                    <span className="text-[#A8A097]">{contact.emailLabel}</span>
                  )}
                </dd>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 py-4 sm:gap-4">
                <dt className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#C69583]">
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp</span>
                </dt>
                <dd className="max-w-full break-all text-sm">
                  {hasWhatsapp ? (
                    <a
                      href={`https://wa.me/${contact.whatsappNumber.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#FAF8F5] underline decoration-[#C69583]/50 underline-offset-4 transition-colors hover:text-[#C69583]"
                    >
                      {contact.whatsappNumber}
                    </a>
                  ) : (
                    <span className="text-[#A8A097]">
                      {contact.whatsappLabel}
                    </span>
                  )}
                </dd>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 py-4 sm:gap-4">
                <dt className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#C69583]">
                  <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>LinkedIn</span>
                </dt>
                <dd className="max-w-full break-all text-sm">
                  {hasLinkedin ? (
                    <a
                      href={contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#FAF8F5] underline decoration-[#C69583]/50 underline-offset-4 transition-colors hover:text-[#C69583]"
                    >
                      View Profile
                    </a>
                  ) : (
                    <span className="text-[#A8A097]">
                      {contact.linkedinLabel}
                    </span>
                  )}
                </dd>
              </div>
            </dl>

            <div className="mt-8">
              <button
                type="button"
                onClick={handleCvAction}
                className="inline-flex min-h-[44px] items-center gap-2.5 border border-[#C69583]/60 px-5 py-3 text-xs font-semibold tracking-wider uppercase text-[#E5DACD] transition-colors duration-150 hover:bg-[#C69583] hover:text-[#0B0B0D]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </button>
            </div>
          </Reveal>

          {/* Right Column: Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="border border-[#FAF8F5]/12 bg-[#141417] p-6 sm:p-10">
              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2
                    className="mx-auto h-10 w-10 text-[#C69583]"
                    aria-hidden="true"
                  />
                  <h4 className="mt-4 font-serif text-3xl font-medium text-[#FAF8F5]">
                    Brief Saved &amp; Ready
                  </h4>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#CFC8C0]">
                    Thank you, {name}. Your inquiry regarding{' '}
                    <span className="text-[#E5DACD]">{subject}</span> is saved
                    locally in your browser.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleDownloadBrief}
                      className="inline-flex items-center gap-2 border border-[#C69583]/60 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#E5DACD] transition-colors hover:bg-[#C69583] hover:text-[#0B0B0D]"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Download Brief</span>
                    </button>
                    {hasEmail && (
                      <a
                        href={`mailto:${contact.email}?subject=${encodeURIComponent(
                          `${subject} — ${name}`,
                        )}&body=${encodeURIComponent(
                          `From: ${name} (${email})\n\n${message}`,
                        )}`}
                        className="inline-flex items-center gap-2 bg-[#C69583] px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#0B0B0D] transition-colors hover:bg-[#DDB6A7]"
                      >
                        Send via Email App
                      </a>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="mt-6 inline-block text-xs font-medium tracking-wider uppercase text-[#C69583] underline underline-offset-4 hover:text-[#DDB6A7]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#E5DACD]"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-2 w-full border border-[#FAF8F5]/15 bg-[#0B0B0D] px-4 py-3 text-sm text-[#FAF8F5] placeholder-[#7A746E] transition-colors focus:border-[#C69583] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#E5DACD]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-2 w-full border border-[#FAF8F5]/15 bg-[#0B0B0D] px-4 py-3 text-sm text-[#FAF8F5] placeholder-[#7A746E] transition-colors focus:border-[#C69583] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#E5DACD]"
                    >
                      Inquiry Type
                    </label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="mt-2 w-full border border-[#FAF8F5]/15 bg-[#0B0B0D] px-4 py-3 text-sm text-[#FAF8F5] transition-colors focus:border-[#C69583] focus:outline-none"
                    >
                      <option value="Brand Partnership">Brand Partnership</option>
                      <option value="Marketing Collaboration">
                        Marketing Collaboration
                      </option>
                      <option value="Event Management & Activation">
                        Event Management &amp; Activation
                      </option>
                      <option value="Career Opportunity">Career Opportunity</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#E5DACD]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share details about your collaboration, project, or event..."
                      className="mt-2 w-full resize-y border border-[#FAF8F5]/15 bg-[#0B0B0D] px-4 py-3 text-sm text-[#FAF8F5] placeholder-[#7A746E] transition-colors focus:border-[#C69583] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-[#E88D7D]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 bg-[#C69583] px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-[#0B0B0D] transition-colors duration-150 hover:bg-[#DDB6A7] sm:w-auto"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
