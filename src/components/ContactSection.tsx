import React, { useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PORTFOLIO_DATA, SocialLinkSlot } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';

interface ContactSectionProps {
  onBackToTop: () => void;
  onToast: (msg: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  onBackToTop,
  onToast,
}) => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');

  const copyValue = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      onToast(`Copied ${text}`);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      window.location.href = field === 'email' ? `mailto:${text}` : `tel:${text}`;
    }
  };

  const handleSocialClick = async (item: SocialLinkSlot) => {
    if (item.url) {
      window.open(item.url, '_blank', 'noopener,noreferrer');
      return;
    }
    try {
      await navigator.clipboard.writeText(item.handlePlaceholder);
    } catch {
      // Ignore clipboard failure
    }
    const msg = `${item.label} ID (${item.handlePlaceholder}) copied — add your direct profile URL in src/data/portfolio.ts`;
    setSocialNotice(msg);
    onToast(`Copied ${item.handlePlaceholder}`);
    window.setTimeout(() => setSocialNotice(null), 4000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${PORTFOLIO_DATA.brand.email}?subject=${subject}&body=${body}`;
    onToast('Opening your email client with pre-filled message...');
    setName('');
    setSenderEmail('');
    setMessage('');
  };

  const getSocialIcon = (id: SocialLinkSlot['id']) => {
    switch (id) {
      case 'github':
        return Github;
      case 'linkedin':
        return Linkedin;
      case 'instagram':
        return Instagram;
    }
  };

  return (
    <footer
      id="contact"
      className="relative pt-24 sm:pt-32 pb-10 border-t border-white/10 bg-[#050505]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Side */}
          <div className="lg:col-span-6 flex flex-col gap-7">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-display tracking-[0.24em] uppercase text-[#FF5A1F]">
              <span className="w-2 h-2 rounded-full bg-[#FF5A1F] animate-pulse" />
              <span>AVAILABLE FOR OPPORTUNITIES &amp; COLLABORATION</span>
            </div>

            <h2 className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.88] text-4xl sm:text-6xl lg:text-7xl text-metallic">
              LET&apos;S CREATE
              <br />
              SOMETHING
              <br />
              <span className="text-white">EXTRAORDINARY.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#999999] max-w-lg leading-relaxed">
              Open to internships, full-stack web projects, AI &amp; Data Science collaborations, and security engineering challenges.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <MagneticButton
                href={`mailto:${PORTFOLIO_DATA.brand.email}`}
                variant="primary"
                cursorLabel="EMAIL"
              >
                <span>SEND AN EMAIL</span>
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton
                variant="secondary"
                onClick={() => copyValue(PORTFOLIO_DATA.brand.email, 'email')}
                cursorLabel="COPY"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#FF5A1F]" />
                    <span className="text-[#FF5A1F]">EMAIL COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#FF5A1F]" />
                    <span>COPY EMAIL</span>
                  </>
                )}
              </MagneticButton>
            </div>

            {/* Direct Info Card */}
            <div className="hairline-card divide-y divide-white/10 mt-2">
              <div className="p-5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[10px] font-display tracking-[0.24em] uppercase text-[#999999] flex items-center gap-2">
                    <Mail className="w-3 h-3 text-[#FF5A1F]" />
                    <span>EMAIL</span>
                  </p>
                  <a
                    href={`mailto:${PORTFOLIO_DATA.brand.email}`}
                    className="text-sm sm:text-base font-medium text-white hover:text-[#FF5A1F] transition-colors mt-1 block truncate"
                  >
                    {PORTFOLIO_DATA.brand.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue(PORTFOLIO_DATA.brand.email, 'email')}
                  aria-label="Copy email address"
                  className="w-9 h-9 border border-white/15 flex items-center justify-center text-[#999999] hover:text-[#FF5A1F] hover:border-[#FF5A1F] transition-colors shrink-0"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-[#FF5A1F]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="p-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-display tracking-[0.24em] uppercase text-[#999999] flex items-center gap-2">
                    <Phone className="w-3 h-3 text-[#FF5A1F]" />
                    <span>PHONE</span>
                  </p>
                  <a
                    href={`tel:${PORTFOLIO_DATA.brand.phoneRaw}`}
                    className="text-sm sm:text-base font-medium text-white hover:text-[#FF5A1F] transition-colors mt-1 block font-display tracking-wider"
                  >
                    {PORTFOLIO_DATA.brand.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue(PORTFOLIO_DATA.brand.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="w-9 h-9 border border-white/15 flex items-center justify-center text-[#999999] hover:text-[#FF5A1F] hover:border-[#FF5A1F] transition-colors shrink-0"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-4 h-4 text-[#FF5A1F]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-display tracking-[0.24em] uppercase text-[#999999] flex items-center gap-2">
                    <MapPin className="w-3 h-3 text-[#FF5A1F]" />
                    <span>LOCATION</span>
                  </p>
                  <p className="text-sm sm:text-base font-medium text-white mt-1">
                    {PORTFOLIO_DATA.brand.location}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {PORTFOLIO_DATA.socialLinks.map((item) => {
                    const Icon = getSocialIcon(item.id);
                    return item.url ? (
                      <a
                        key={item.id}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="OPEN"
                        aria-label={`${item.label} (${item.handlePlaceholder})`}
                        title={`${item.label}: ${item.handlePlaceholder}`}
                        className="inline-flex items-center gap-2 px-3 py-2 border border-white/15 bg-[#050505] text-xs font-display tracking-[0.12em] text-white hover:border-[#FF5A1F] hover:text-[#FF5A1F] transition-colors"
                      >
                        <Icon className="w-3.5 h-3.5 text-[#FF5A1F]" />
                        <span>{item.handlePlaceholder}</span>
                      </a>
                    ) : (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSocialClick(item)}
                        data-cursor="COPY"
                        aria-label={`${item.label} (${item.handlePlaceholder})`}
                        title={`${item.label}: ${item.handlePlaceholder}`}
                        className="inline-flex items-center gap-2 px-3 py-2 border border-white/15 bg-[#050505] text-xs font-display tracking-[0.12em] text-white hover:border-[#FF5A1F] hover:text-[#FF5A1F] transition-colors"
                      >
                        <Icon className="w-3.5 h-3.5 text-[#FF5A1F]" />
                        <span>{item.handlePlaceholder}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {socialNotice && (
                <div className="px-5 py-3 text-[11px] text-[#FF5A1F] bg-[#090909]">
                  {socialNotice}
                </div>
              )}
            </div>
          </div>

          {/* Right Side: Functional Direct Message Form */}
          <div className="lg:col-span-6">
            <form onSubmit={handleFormSubmit} className="hairline-card p-6 sm:p-8 flex flex-col gap-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-display text-xs tracking-[0.22em] uppercase text-white">
                  DIRECT INQUIRY
                </span>
                <span className="font-display text-[10px] tracking-[0.2em] uppercase text-[#FF5A1F]">
                  PRE-FILLS EMAIL CLIENT
                </span>
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[10px] font-display tracking-[0.22em] uppercase text-[#999999] mb-2"
                >
                  YOUR NAME
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 bg-[#050505] border border-white/15 text-sm text-white placeholder-[#555555] focus:border-[#FF5A1F] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[10px] font-display tracking-[0.22em] uppercase text-[#999999] mb-2"
                >
                  YOUR EMAIL
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 bg-[#050505] border border-white/15 text-sm text-white placeholder-[#555555] focus:border-[#FF5A1F] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[10px] font-display tracking-[0.22em] uppercase text-[#999999] mb-2"
                >
                  PROJECT OR OPPORTUNITY DETAILS
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about what we can build together..."
                  className="w-full px-4 py-3 bg-[#050505] border border-white/15 text-sm text-white placeholder-[#555555] focus:border-[#FF5A1F] focus:outline-none transition-colors resize-y"
                />
              </div>

              <button
                type="submit"
                data-cursor="SEND"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[#FF5A1F] text-[#050505] font-display text-xs font-bold tracking-[0.2em] uppercase hover:bg-white transition-colors"
              >
                <span>SEND MESSAGE</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Footer Bar */}
        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-display tracking-[0.2em] uppercase text-[#999999]">
          <p>
            © {new Date().getFullYear()} {PORTFOLIO_DATA.brand.name}. BUILT WITH PRECISION.
          </p>

          <button
            type="button"
            onClick={onBackToTop}
            data-cursor="TOP"
            className="inline-flex items-center gap-2 text-white hover:text-[#FF5A1F] transition-colors"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#FF5A1F]" />
          </button>
        </div>
      </div>
    </footer>
  );
};
