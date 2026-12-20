import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, Send, Download, Eye, CheckCircle2, FileText, ArrowUpRight, Linkedin, Github, Figma, Loader2, AlertCircle, Copy, Check } from 'lucide-react';
import { personalInfo } from '../data/config';
import { generateResumePdf } from '../utils/generateResumePdf';
import { ResumePreviewModal } from './ResumePreviewModal';

type SubmitStatus = 'idle' | 'sent' | 'needs_activation';
type ResumeStatus = 'idle' | 'generating' | 'done' | 'error';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '', honeypot: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const [lastSenderName, setLastSenderName] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [resumeStatus, setResumeStatus] = useState<ResumeStatus>('idle');
  const [previewOpen, setPreviewOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = personalInfo.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 2200);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Silently ignore automated bot submissions caught by the honeypot field
    if (formData.honeypot.trim() !== '') {
      setLastSenderName(formData.name.trim() || 'there');
      setSubmitStatus('sent');
      setFormData({ name: '', email: '', message: '', honeypot: '' });
      return;
    }

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setErrorMessage('Please fill in all fields before sending.');
      return;
    }

    if (name.length < 2) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (message.length < 5) {
      setErrorMessage('Please enter a brief message before sending.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim();

    try {
      if (formspreeEndpoint) {
        const response = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            message,
            _replyto: email,
            _subject: `Portfolio Contact from ${name}`,
          }),
        });

        if (!response.ok) {
          throw new Error('Delivery failed. Please try again in a moment.');
        }

        setLastSenderName(name);
        setSubmitStatus('sent');
        setFormData({ name: '', email: '', message: '', honeypot: '' });
      } else {
        const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(personalInfo.email)}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            message,
            _replyto: email,
            _subject: `New Portfolio Message from ${name}`,
            _template: 'table',
            _captcha: 'false',
          }),
        });

        const data = await response.json().catch(() => null);
        const isSuccess = data && (data.success === true || data.success === 'true');
        const needsActivation =
          data && typeof data.message === 'string' && /activation/i.test(data.message);

        if (isSuccess) {
          setLastSenderName(name);
          setSubmitStatus('sent');
          setFormData({ name: '', email: '', message: '', honeypot: '' });
        } else if (needsActivation) {
          setLastSenderName(name);
          setSubmitStatus('needs_activation');
          setFormData({ name: '', email: '', message: '', honeypot: '' });
        } else {
          throw new Error(
            (data && typeof data.message === 'string' && data.message) ||
              'Unable to send your message right now.'
          );
        }
      }
    } catch (err) {
      const msg =
        err instanceof Error && err.message
          ? err.message
          : 'Could not reach the email service right now.';
      setErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownloadResume = async () => {
    if (resumeStatus === 'generating') return;
    setResumeStatus('generating');
    try {
      await generateResumePdf();
      setResumeStatus('done');
      window.setTimeout(() => setResumeStatus('idle'), 2800);
    } catch {
      setResumeStatus('error');
      window.setTimeout(() => setResumeStatus('idle'), 3500);
    }
  };

  return (
    <section id="contact" className="py-20 bg-[#FAFAF8] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

        {/* Resume Banner CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-8 sm:p-10 rounded-3xl bg-white border border-[#E5E5E5] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#7C3AED] uppercase">
              <FileText className="w-4 h-4" />
              <span>Curriculum Vitae</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#171717]">
              Want to know more about my journey?
            </h3>
            <p className="text-sm text-[#666666] max-w-xl">
              Download my complete UI/UX design resume highlighting education, design tools, certifications, and project experience.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#FAFAF8] border border-[#E5E5E5] text-[#171717] text-sm font-semibold hover:border-[#7C3AED] hover:text-[#7C3AED] transition-all duration-200 shadow-xs active:scale-95"
              >
                <Eye className="w-4 h-4" />
                <span>Preview Resume</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadResume}
                disabled={resumeStatus === 'generating'}
                className={`inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-white text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-md active:scale-95 disabled:opacity-75 disabled:cursor-not-allowed ${
                  resumeStatus === 'done'
                    ? 'bg-emerald-600 hover:bg-emerald-600'
                    : resumeStatus === 'error'
                    ? 'bg-red-600 hover:bg-red-700'
                    : 'bg-[#171717] hover:bg-[#7C3AED]'
                }`}
              >
                {resumeStatus === 'generating' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Preparing PDF...</span>
                  </>
                ) : resumeStatus === 'done' ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>PDF Downloaded!</span>
                  </>
                ) : resumeStatus === 'error' ? (
                  <>
                    <AlertCircle className="w-4 h-4" />
                    <span>Try Again</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </>
                )}
              </button>
            </div>
            <span className="text-[11px] font-mono text-[#666666] md:pr-2">
              {resumeStatus === 'error'
                ? 'Could not generate PDF. Please try again.'
                : 'Formatted A4 PDF · Ready to share'}
            </span>
          </div>
        </motion.div>

        {/* Contact Form & Information */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left Column: Contact Heading & Direct Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E5E5E5] text-xs font-mono text-[#7C3AED] mb-3">
                <Mail className="w-3.5 h-3.5" />
                <span>08. GET IN TOUCH</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#171717] tracking-tight leading-tight">
                Let's Create Something Meaningful.
              </h2>
              <p className="text-sm sm:text-base text-[#666666] leading-relaxed mt-4">
                Have an idea, project or opportunity? I'd love to connect and explore how we can turn it into a meaningful digital experience.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-4 pt-2">
              <div className="p-5 rounded-2xl bg-white border border-[#E5E5E5] hover:border-[#7C3AED] transition-all duration-200 flex items-center justify-between gap-3 group shadow-xs">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-4 min-w-0 flex-1"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#FAFAF8] border border-[#E5E5E5] flex items-center justify-center text-[#7C3AED] group-hover:bg-[#7C3AED] group-hover:text-white transition-all shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-mono text-[#666666] block">Direct Email</span>
                    <span className="text-sm font-bold text-[#171717] group-hover:text-[#7C3AED] transition-colors block truncate">
                      {personalInfo.email}
                    </span>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={emailCopied ? 'Email address copied' : 'Copy email address'}
                  title={emailCopied ? 'Copied!' : 'Copy email address'}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-all shrink-0 active:scale-95 ${
                    emailCopied
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                      : 'bg-[#FAFAF8] border-[#E5E5E5] text-[#171717] hover:border-[#7C3AED] hover:text-[#7C3AED]'
                  }`}
                >
                  {emailCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  {
                    name: 'LinkedIn',
                    subtitle: 'Connect',
                    href: personalInfo.socials.linkedin,
                    icon: Linkedin,
                  },
                  {
                    name: 'GitHub',
                    subtitle: 'Code',
                    href: personalInfo.socials.github,
                    icon: Github,
                  },
                  {
                    name: 'Figma',
                    subtitle: 'Designs',
                    href: personalInfo.socials.figma,
                    icon: Figma,
                  },
                ].map((profile) => {
                  const IconComp = profile.icon;
                  return (
                    <a
                      key={profile.name}
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 rounded-2xl bg-white border border-[#E5E5E5] hover:border-[#7C3AED] transition-all duration-200 flex flex-col justify-between gap-3 group shadow-xs"
                    >
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded-xl bg-[#FAFAF8] border border-[#E5E5E5] flex items-center justify-center text-[#7C3AED] group-hover:bg-[#7C3AED] group-hover:text-white transition-all">
                          <IconComp className="w-4 h-4" />
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#7C3AED] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                      </div>
                      <div>
                        <span className="text-sm font-bold text-[#171717] group-hover:text-[#7C3AED] transition-colors block">
                          {profile.name}
                        </span>
                        <span className="text-[11px] font-mono text-[#666666] block">
                          {profile.subtitle}
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>

              <div className="p-5 rounded-2xl bg-white border border-[#E5E5E5] flex items-center gap-4 shadow-xs">
                <div className="w-12 h-12 rounded-xl bg-[#FAFAF8] border border-[#E5E5E5] flex items-center justify-center text-[#7C3AED]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-[#666666] block">Current Location</span>
                  <span className="text-sm font-bold text-[#171717]">
                    Visakhapatnam, Andhra Pradesh, India
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7 bg-white border border-[#E5E5E5] rounded-3xl p-6 sm:p-8 md:p-10 shadow-xs">
            {submitStatus !== 'idle' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                aria-live="polite"
                className="py-12 text-center space-y-4"
              >
                <div
                  className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center ${
                    submitStatus === 'sent'
                      ? 'bg-emerald-100 text-emerald-600'
                      : 'bg-amber-100 text-amber-600'
                  }`}
                >
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-[#171717]">
                  {submitStatus === 'sent'
                    ? 'Message Sent Successfully!'
                    : 'One-Time Inbox Activation Required'}
                </h3>
                <p className="text-sm text-[#666666] max-w-md mx-auto leading-relaxed">
                  {submitStatus === 'sent' ? (
                    <>
                      Thank you for reaching out, <span className="font-semibold text-[#171717]">{lastSenderName}</span>. Your message has been delivered straight to {personalInfo.shortName}&apos;s inbox and she will reply to your email shortly.
                    </>
                  ) : (
                    <>
                      Your message has been queued, <span className="font-semibold text-[#171717]">{lastSenderName}</span>! Because this is the first submission, FormSubmit sent a one-time <span className="font-semibold text-[#171717]">Activate Form</span> email to <span className="font-semibold text-[#171717]">{personalInfo.email}</span> (check Spam if needed). Once activated, every message arrives instantly.
                    </>
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitStatus('idle')}
                  className="px-6 py-2.5 rounded-full bg-[#171717] text-white text-xs font-semibold hover:bg-[#7C3AED] transition-colors mt-4"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-[#171717]">
                    Send a Message
                  </h3>
                  <p className="text-xs text-[#666666]">
                    Your message is delivered directly to {personalInfo.shortName}&apos;s inbox — no email app needed.
                  </p>
                </div>

                {/* Invisible honeypot field for spam bots */}
                <input
                  type="text"
                  name="honeypot"
                  value={formData.honeypot}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                {errorMessage && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium flex items-start gap-2.5"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                    <div className="space-y-1">
                      <p>{errorMessage}</p>
                      <p className="text-red-600/80 font-normal">
                        You can also reach out directly at{' '}
                        <a
                          href={`mailto:${personalInfo.email}`}
                          className="underline font-semibold hover:text-red-800"
                        >
                          {personalInfo.email}
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-mono font-bold text-[#171717] uppercase mb-2">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      autoComplete="name"
                      maxLength={100}
                      disabled={isSubmitting}
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Alex Morgan"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAFAF8] border border-[#E5E5E5] text-sm text-[#171717] placeholder:text-slate-400 focus:outline-none focus:border-[#7C3AED] focus:bg-white transition-all disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-mono font-bold text-[#171717] uppercase mb-2">
                      Your Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      autoComplete="email"
                      maxLength={150}
                      disabled={isSubmitting}
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. alex@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAFAF8] border border-[#E5E5E5] text-sm text-[#171717] placeholder:text-slate-400 focus:outline-none focus:border-[#7C3AED] focus:bg-white transition-all disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-mono font-bold text-[#171717] uppercase mb-2">
                      Your Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      maxLength={2000}
                      disabled={isSubmitting}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project, idea or opportunity..."
                      className="w-full px-4 py-3 rounded-xl bg-[#FAFAF8] border border-[#E5E5E5] text-sm text-[#171717] placeholder:text-slate-400 focus:outline-none focus:border-[#7C3AED] focus:bg-white transition-all resize-none disabled:opacity-60"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-6 rounded-full bg-[#171717] text-white text-sm font-semibold hover:bg-[#7C3AED] transition-all duration-200 shadow-sm flex items-center justify-center gap-2 active:scale-98 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>

      <ResumePreviewModal isOpen={previewOpen} onClose={() => setPreviewOpen(false)} />
    </section>
  );
};
