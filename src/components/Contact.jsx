import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import { ContactPaperPlaneIllustration } from './Illustrations';

export default function Contact() {
  const { personal } = portfolioData;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status.state !== 'idle') {
      setStatus({ state: 'idle', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setStatus({
        state: 'error',
        message:
          'Form key not configured yet. Please add VITE_WEB3FORMS_ACCESS_KEY in .env or email directly.',
      });
      return;
    }

    setStatus({ state: 'sending', message: 'Sending...' });

    try {
      const payload = new FormData();
      payload.append('access_key', accessKey);
      payload.append('subject', `New Portfolio Message from ${formData.name}`);
      payload.append('from_name', formData.name);
      payload.append('name', formData.name);
      payload.append('email', formData.email);
      payload.append('message', formData.message);

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: payload,
      });

      const data = await response.json();

      if (data.success) {
        setStatus({
          state: 'success',
          message: 'Message sent successfully! I will get back to you soon.',
        });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus({
          state: 'error',
          message: data.message || 'Something went wrong. Please try again.',
        });
      }
    } catch {
      setStatus({
        state: 'error',
        message: 'Network error. Please try again or reach out via email.',
      });
    }
  };

  const isSending = status.state === 'sending';

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="08"
          eyebrow="Get in touch"
          title="Contact"
          subtitle="Always glad to talk about internships, product ideas, or interesting problems worth solving."
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start"
        >
          {/* Left Column: Let's Connect Message Form */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h3 className="font-serif-editorial text-3xl sm:text-4xl font-medium leading-tight text-[var(--text-primary)] mb-4">
                Let&apos;s Connect
              </h3>

              <p className="pl-4 border-l-2 border-[var(--accent-highlight)] text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)] max-w-md">
                Open for new opportunities, collaborations, and building impactful projects.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono-editorial text-xs uppercase tracking-wider text-[var(--text-primary)] mb-2"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full px-4 py-3 border border-[var(--border-strong)] bg-[var(--bg-card)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/65 focus:outline-none focus:border-[var(--accent-highlight)] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono-editorial text-xs uppercase tracking-wider text-[var(--text-primary)] mb-2"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  className="w-full px-4 py-3 border border-[var(--border-strong)] bg-[var(--bg-card)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/65 focus:outline-none focus:border-[var(--accent-highlight)] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-editorial text-xs uppercase tracking-wider text-[var(--text-primary)] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  className="w-full px-4 py-3 border border-[var(--border-strong)] bg-[var(--bg-card)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/65 focus:outline-none focus:border-[var(--accent-highlight)] transition-colors resize-y"
                />
              </div>

              <div className="flex flex-col items-start gap-3 pt-1">
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSending}
                  className="inline-flex items-center gap-2.5 px-6 py-3 border border-[var(--border-strong)] bg-[var(--button-primary-bg)] text-[var(--button-primary-text)] hover:bg-[var(--button-primary-hover)] disabled:opacity-65 text-xs font-mono-editorial uppercase tracking-wider cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-highlight)]"
                >
                  <span>{isSending ? 'Sending...' : 'Send Message'}</span>
                  <Send className="w-3.5 h-3.5" />
                </motion.button>

                {status.state === 'success' && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-2 text-sm text-[var(--accent-highlight)]"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{status.message}</span>
                  </motion.p>
                )}

                {status.state === 'error' && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-start gap-2 text-sm text-red-500 dark:text-red-400"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{status.message}</span>
                  </motion.p>
                )}
              </div>
            </form>
          </div>

          {/* Right Column: Illustration + Direct Contact Links */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-4">
              <ContactPaperPlaneIllustration />
              <span className="font-handwritten text-2xl text-[var(--accent-highlight)]">
                say hello anytime
              </span>
            </div>

            <div className="divide-y divide-[var(--border-color)] border-y border-[var(--border-color)]">
              <a
                href={`mailto:${personal.email}?subject=Hello%20Prateek`}
                className="flex items-center justify-between gap-4 py-4 px-2 hover:bg-[var(--bg-card)] transition-colors group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <Mail className="w-4 h-4 shrink-0 text-[var(--accent-highlight)]" />
                  <div className="min-w-0">
                    <p className="text-xs text-[var(--text-secondary)]">Email</p>
                    <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                      {personal.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-[var(--text-secondary)] group-hover:text-[var(--accent-highlight)] transition-colors" />
              </a>

              <a
                href={`tel:${personal.phone.replace(/\s+/g, '')}`}
                className="flex items-center justify-between gap-4 py-4 px-2 hover:bg-[var(--bg-card)] transition-colors group"
              >
                <div className="flex items-center gap-3.5">
                  <Phone className="w-4 h-4 shrink-0 text-[var(--accent-highlight)]" />
                  <div>
                    <p className="text-xs text-[var(--text-secondary)]">Phone</p>
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      {personal.phone}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-[var(--text-secondary)] group-hover:text-[var(--accent-highlight)] transition-colors" />
              </a>

              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 py-4 px-2 hover:bg-[var(--bg-card)] transition-colors group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <Github className="w-4 h-4 shrink-0 text-[var(--accent-highlight)]" />
                  <div className="min-w-0">
                    <p className="text-xs text-[var(--text-secondary)]">GitHub</p>
                    <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                      {personal.githubLabel}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-[var(--text-secondary)] group-hover:text-[var(--accent-highlight)] transition-colors" />
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 py-4 px-2 hover:bg-[var(--bg-card)] transition-colors group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <Linkedin className="w-4 h-4 shrink-0 text-[var(--accent-highlight)]" />
                  <div className="min-w-0">
                    <p className="text-xs text-[var(--text-secondary)]">LinkedIn</p>
                    <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                      {personal.linkedinLabel}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-[var(--text-secondary)] group-hover:text-[var(--accent-highlight)] transition-colors" />
              </a>

              <div className="flex items-center gap-3.5 py-4 px-2">
                <MapPin className="w-4 h-4 shrink-0 text-[var(--accent-highlight)]" />
                <div>
                  <p className="text-xs text-[var(--text-secondary)]">Based in</p>
                  <p className="text-sm font-medium text-[var(--text-primary)]">
                    {personal.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-1">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={personal.resumePath}
                download={personal.resumeFilename}
                className="inline-flex items-center gap-2.5 px-6 py-3 border border-[var(--border-strong)] bg-[var(--bg-card)] hover:border-[var(--accent-highlight)] text-[var(--text-primary)] text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-highlight)]"
              >
                <Download className="w-4 h-4 text-[var(--accent-highlight)]" />
                <span>Download Resume</span>
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
