import { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Send } from 'lucide-react';
import { z } from 'zod';
import { SOCIAL_LINKS, CONTACT_INFO } from '@/lib/constants';
import { useToast } from '@/hooks/use-toast';

const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '';

const contactSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100),
  email: z.string().trim().email('Invalid email').max(255),
  message: z.string().trim().min(1, 'Message is required').max(1000),
});

const links = [
  { label: CONTACT_INFO.email, href: SOCIAL_LINKS.EMAIL, external: false },
  { label: 'GitHub', href: SOCIAL_LINKS.GITHUB, external: true },
  { label: 'LinkedIn', href: SOCIAL_LINKS.LINKEDIN, external: true },
  { label: 'LeetCode', href: SOCIAL_LINKS.LEETCODE, external: true },
];

const inputClass =
  'w-full bg-transparent border-b border-white/[0.08] focus:border-clay/60 outline-none py-3 text-[14px] text-[hsl(var(--color-text))] placeholder:text-[hsl(var(--color-text-muted))] transition-colors duration-300';

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          ...result.data,
          from_name: result.data.name,
        }),
      });

      if (response.ok) {
        toast({ title: 'Message sent', description: "I'll get back to you soon." });
        setFormData({ name: '', email: '', message: '' });
      } else {
        toast({ title: 'Something went wrong', description: 'Please try again.', variant: 'destructive' });
      }
    } catch {
      toast({ title: 'Network error', description: 'Please try again later.', variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <div className="flex items-baseline gap-4 mb-6">
            <span className="section-number">05</span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-[hsl(var(--color-text))]">
              Contact
            </h2>
          </div>
          <div className="mb-4">
            <span className="text-3xl md:text-[42px] font-heading font-bold text-[hsl(var(--color-text))] leading-tight block">
              Let's build
            </span>
            <span className="text-3xl md:text-[42px] font-serif italic text-clay leading-tight block">
              something intelligent
            </span>
          </div>
          <p className="text-[14px] text-[hsl(var(--color-text-secondary))] max-w-md">
            Open to opportunities, collaborations, and interesting problems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-[1fr_1.2fr] gap-16 items-start">
          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4"
          >
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="block text-[14px] text-taupe hover:text-clay underline underline-offset-4 decoration-white/[0.1] hover:decoration-clay/40 transition-all duration-300"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4">
              <p className="font-mono text-[11px] text-[hsl(var(--color-text-muted))] tracking-wider">
                {CONTACT_INFO.location}
              </p>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            aria-label="Contact form"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            <div>
              <label htmlFor="contact-name" className="sr-only">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                className={inputClass}
              />
              {errors.name && <p id="contact-name-error" className="text-[12px] text-red-400 mt-1">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="contact-email" className="sr-only">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                className={inputClass}
              />
              {errors.email && <p id="contact-email-error" className="text-[12px] text-red-400 mt-1">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="contact-message" className="sr-only">Message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Message"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className={`${inputClass} resize-none`}
              />
              {errors.message && <p id="contact-message-error" className="text-[12px] text-red-400 mt-1">{errors.message}</p>}
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-clay text-[hsl(var(--color-bg))] text-[13px] font-medium hover:bg-clay-hover disabled:opacity-50 transition-all duration-300 mt-2"
            >
              {isSubmitting ? 'Sending...' : 'Send message'}
              <Send className="w-3.5 h-3.5" />
            </button>
          </motion.form>
        </div>

        {/* Footer */}
        <div className="hairline mt-20 mb-8" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 font-mono text-[11px] text-[hsl(var(--color-text-muted))]">
          <span>© 2026 Neel Sanghvi</span>
          <span>Bengaluru, India</span>
        </div>
      </div>
    </section>
  );
};

export default Contact;
