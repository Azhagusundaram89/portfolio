import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Eye,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';
import { GitHubIcon, LinkedInIcon } from '../ui/SocialIcons';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

const hasEmailJsConfig =
  Boolean(EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY) &&
  !String(EMAILJS_SERVICE_ID).startsWith('your_');

const hasWeb3FormsConfig =
  Boolean(WEB3FORMS_ACCESS_KEY) && !String(WEB3FORMS_ACCESS_KEY).startsWith('your_');

export default function Contact({ onOpenResume }) {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (status === 'error' || status === 'success') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedSubject = formState.subject.trim() || 'Portfolio Contact Inquiry';
    const trimmedMessage = formState.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus('error');
      setFeedback('Please fill in your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    setStatus('loading');
    setFeedback('');

    try {
      if (hasEmailJsConfig) {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            from_name: trimmedName,
            from_email: trimmedEmail,
            subject: trimmedSubject,
            message: trimmedMessage,
            to_name: PERSONAL_INFO.name,
          },
          { publicKey: EMAILJS_PUBLIC_KEY }
        );
      } else if (hasWeb3FormsConfig) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            name: trimmedName,
            email: trimmedEmail,
            subject: `[Portfolio] ${trimmedSubject}`,
            message: trimmedMessage,
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Web3Forms submission failed.');
        }
      } else {
        const res = await fetch(`https://formsubmit.co/ajax/${PERSONAL_INFO.email}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            _subject: `[Portfolio] ${trimmedSubject}`,
            message: trimmedMessage,
            _template: 'table',
            _captcha: false,
          }),
        });

        const data = await res.json().catch(() => ({}));
        const isActivatedSuccess =
          res.ok && (data.success === true || data.success === 'true');

        if (!isActivatedSuccess) {
          const serverMsg = String(data.message || '');
          if (serverMsg.toLowerCase().includes('activat')) {
            throw new Error(
              'First-time setup: Please open azhagusundaram89@gmail.com (check Spam too) and click the "Activate Form" link from FormSubmit, then resend.'
            );
          }
          throw new Error(
            serverMsg ||
              'Could not send the message right now. Please try emailing directly at azhagusundaram89@gmail.com.'
          );
        }
      }

      setStatus('success');
      setFeedback('Thank you for reaching out. Your message has been sent successfully.');
      setFormState({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus('error');
      setFeedback(
        err?.message ||
          'Could not send the message right now. Please try emailing directly at azhagusundaram89@gmail.com.'
      );
    }
  };

  const mailtoFallback = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    formState.subject || 'Opportunity Inquiry'
  )}&body=${encodeURIComponent(
    `Hi Azhagusundaram,\n\n${formState.message || ''}\n\nBest regards,\n${formState.name || ''}`
  )}`;

  return (
    <section
      id="contact"
      className="border-t border-slate-200/80 bg-white py-14 text-slate-900 transition-colors duration-300 dark:border-white/[0.06] dark:bg-[#0A0F1C] dark:text-slate-100 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          step="06"
          eyebrow="Contact"
          title="Let's Connect"
          subtitle="Preferred target: Entry-level Data Engineer, Python Developer, and AI/ML roles in Chennai, India. Feel free to reach out for opportunities or collaboration."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="min-w-0 lg:col-span-5"
          >
            <div className="flex h-full flex-col justify-between gap-5 rounded-2xl border border-slate-200/90 bg-[#F7F6F2] p-6 shadow-card-light sm:p-8 dark:border-white/[0.08] dark:bg-[#0E1526] dark:shadow-card-dark">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Direct Email
                </p>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-sky-600 dark:text-white dark:hover:text-sky-400 break-all"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                    {PERSONAL_INFO.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-sky-400 hover:text-sky-600 dark:border-white/[0.08] dark:bg-[#171B2A] dark:text-slate-300"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="border-t border-slate-200/80 pt-4 dark:border-white/[0.06]">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Location &amp; Target Roles
                </p>
                <p className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-200">
                  <MapPin className="h-4 w-4 text-emerald-500" />
                  {PERSONAL_INFO.location}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  Preferred Roles: Data Engineer · Python Developer · AI/ML (Entry-Level)
                </p>
              </div>

              <div className="border-t border-slate-200/80 pt-4 dark:border-white/[0.06]">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Profiles &amp; Resume
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  <a
                    href={PERSONAL_INFO.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-white/[0.08] dark:bg-[#171B2A] dark:text-slate-200 dark:hover:text-indigo-300"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={PERSONAL_INFO.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-white/[0.08] dark:bg-[#171B2A] dark:text-slate-200 dark:hover:text-indigo-300"
                  >
                    <LinkedInIcon className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                    LinkedIn
                  </a>
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/35 bg-sky-500/10 px-3 py-2 text-xs font-semibold text-sky-700 transition-colors hover:bg-sky-500/20 dark:text-sky-300"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview Resume
                  </button>
                  <a
                    href={PERSONAL_INFO.resumePath}
                    download={PERSONAL_INFO.resumeFileName}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-600 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download PDF
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="min-w-0 lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-200/90 bg-[#F7F6F2] p-6 shadow-card-light sm:p-8 dark:border-white/[0.08] dark:bg-[#0E1526] dark:shadow-card-dark space-y-5"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-zinc-300"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Recruiter or Hiring Manager"
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/[0.1] dark:bg-[#171B2A] dark:text-slate-100 dark:placeholder:text-slate-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-zinc-300"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/[0.1] dark:bg-[#171B2A] dark:text-slate-100 dark:placeholder:text-slate-500"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-zinc-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formState.subject}
                  onChange={handleChange}
                  placeholder="Entry-Level Python / AI-ML Opportunity"
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/[0.1] dark:bg-[#171B2A] dark:text-slate-100 dark:placeholder:text-slate-500"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-zinc-300"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Share role details, interview schedule, or project inquiry..."
                  className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/[0.1] dark:bg-[#171B2A] dark:text-slate-100 dark:placeholder:text-slate-500"
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`flex flex-col gap-2 rounded-xl border p-3.5 text-xs sm:flex-row sm:items-center sm:justify-between ${
                    status === 'success'
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : 'border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300'
                  }`}
                >
                  <span className="flex items-start gap-2">
                    {status === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    {feedback}
                  </span>
                  {status === 'error' && (
                    <a
                      href={mailtoFallback}
                      className="shrink-0 font-semibold underline underline-offset-2"
                    >
                      Open in Email App
                    </a>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-teal-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-sm transition-all duration-200 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>

                <a
                  href={mailtoFallback}
                  className="text-xs font-medium text-slate-500 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400"
                >
                  Or email directly →
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
