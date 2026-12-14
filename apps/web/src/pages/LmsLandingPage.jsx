import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import Footer from '@/components/Footer.jsx';
import ScrollRevealAnimation from '@/components/ScrollRevealAnimation.jsx';
import GlowButton from '@/components/GlowButton.jsx';
import FAQSection from '@/components/FAQSection.jsx';
import apiServerClient from '@/lib/apiServerClient.js';
import { productsData } from '@/data/products.js';

const product = productsData.find((item) => item.id === 'ai-learning-management-system');

const LmsLandingPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  // Make the browser Back action return visitors to the CPUTEK homepage.
  useEffect(() => {
    window.history.pushState({ lmsLandingPage: true }, '', window.location.href);
    const handlePopState = () => navigate('/', { replace: true });
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [navigate]);

  const handleChange = (event) => {
    setFormData((previous) => ({ ...previous, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await apiServerClient.fetch('/contact/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          subject: formData.subject || 'AI-Powered Learning Management System enquiry',
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        if (data.saved) setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
        throw new Error(data.message || 'Your message could not be sent. Please try again.');
      }
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setIsSent(true);
      toast.success(data.message || 'Your message was sent successfully.');
      window.setTimeout(() => setIsSent(false), 2000);
    } catch (error) {
      toast.error(error.message || 'Your message could not be sent. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!product) return null;
  const ProductIcon = product.icon;

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>AI-Powered Learning Management System | CPUTEK</title>
        <meta name="description" content={product.description} />
        <meta name="robots" content="index,follow" />
      </Helmet>
      <header className="relative z-20 w-full border-b border-white/10 bg-[#111111]">
        <div className="mx-auto flex h-20 max-w-[1400px] items-center px-4 sm:px-6 lg:px-8">
          <Link to="/" aria-label="CPUTEK home" className="inline-flex flex-shrink-0 items-center">
            <img
              src="/images/cputek-logo.jpg"
              alt="CPUTEK"
              className="h-10 w-auto md:h-12"
            />
          </Link>
        </div>
      </header>

      <main className="flex-grow">
        <section className="relative overflow-hidden py-4 md:py-6">
          <div className="pointer-events-none absolute -left-36 top-8 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
          <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-sky-400/10 blur-[120px]" />
          <div className="relative mx-auto grid max-w-7xl items-start gap-7 px-4 sm:px-6 lg:min-h-[calc(100vh-2rem)] lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8">
            <ScrollRevealAnimation>
              <div className="lg:-translate-y-10">
              <Link to="/" className="mb-5 inline-flex items-center gap-2 rounded-full glass-button px-4 py-2 text-sm text-muted-foreground hover:text-primary smooth-transition">
                <ArrowLeft className="h-4 w-4" />
                CPUTEK Home
              </Link>
              <div className="mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                <span className="rounded-xl glass-button p-3"><ProductIcon className="h-6 w-6" /></span>
                {product.heroEyebrow}
              </div>
              <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-7xl">
                {product.title}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-7 text-muted-foreground md:text-xl">
                {product.description}
              </p>
              <div className="mt-7">
                <GlowButton variant="secondary" href="https://lms-demo-silk-pi.vercel.app/dashboard" target="_blank" rel="noopener noreferrer">
                  <span className="inline-flex items-center gap-2 whitespace-nowrap">
                    Explore the Platform
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </span>
                </GlowButton>
              </div>
              </div>
            </ScrollRevealAnimation>

            <ScrollRevealAnimation direction="right">
              <div id="lms-enquiry" className="glass-base rounded-3xl p-5 sm:p-6 lg:p-7">
                <h2 className="mb-5 text-2xl font-bold leading-tight text-foreground sm:text-3xl">Submit Your Queries, and We'll Get Back to You Shortly</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="lms-name" className="mb-2 block font-medium text-foreground">Name *</label>
                      <input id="lms-name" name="name" type="text" value={formData.name} onChange={handleChange} required autoComplete="name" className="w-full rounded-xl glass-button px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary smooth-transition" placeholder="Your name" />
                    </div>
                    <div>
                      <label htmlFor="lms-email" className="mb-2 block font-medium text-foreground">Email *</label>
                      <input id="lms-email" name="email" type="email" value={formData.email} onChange={handleChange} required autoComplete="email" className="w-full rounded-xl glass-button px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary smooth-transition" placeholder="your.email@example.com" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="lms-phone" className="mb-2 block font-medium text-foreground">Phone</label>
                      <input id="lms-phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} autoComplete="tel" className="w-full rounded-xl glass-button px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary smooth-transition" placeholder="Your phone number" />
                    </div>
                    <div>
                      <label htmlFor="lms-subject" className="mb-2 block font-medium text-foreground">Subject</label>
                      <input id="lms-subject" name="subject" type="text" value={formData.subject} onChange={handleChange} className="w-full rounded-xl glass-button px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary smooth-transition" placeholder="How can we help?" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="lms-message" className="mb-2 block font-medium text-foreground">Message *</label>
                    <textarea id="lms-message" name="message" value={formData.message} onChange={handleChange} required rows={3} className="w-full resize-y rounded-xl glass-button px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary smooth-transition" placeholder="Tell us about your learning and training requirements..." />
                  </div>
                  <GlowButton type="submit" disabled={isSubmitting} className="w-full">
                    {isSubmitting ? 'Submitting...' : isSent ? 'Request sent' : 'Request demo'}
                  </GlowButton>
                </form>
              </div>
            </ScrollRevealAnimation>
          </div>
        </section>

        <section id="lms-platform-information" className="scroll-mt-28 py-10 md:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <ScrollRevealAnimation>
              <div className="mb-14 max-w-3xl">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">{product.sectionEyebrow}</p>
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{product.sectionHeading}</h2>
                <div className="mt-4 space-y-4">
                  {product.overview.split(/\n{2,}/).map((paragraph) => (
                    <p key={paragraph} className="text-lg leading-8 text-muted-foreground">{paragraph}</p>
                  ))}
                </div>
              </div>
            </ScrollRevealAnimation>
            <div className="space-y-6">
              {product.contentSections.map((section, index) => (
                <ScrollRevealAnimation key={section.title} delay={index * 0.06}>
                  <article className="grid gap-6 rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.025] p-6 sm:p-9 md:grid-cols-[200px_1fr] md:gap-10">
                    <div>
                      <p className="text-sm font-semibold tracking-[0.18em] text-primary">0{index + 1} / 0{product.contentSections.length}</p>
                      <h3 className="mt-3 text-2xl font-bold leading-tight text-foreground">{section.title}</h3>
                    </div>
                    <div className="space-y-5">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph} className="text-base leading-8 text-muted-foreground md:text-lg">{paragraph}</p>
                      ))}
                      {section.capabilities && (
                        <ul className="space-y-3 pt-2">
                          {section.capabilities.map((capability) => (
                            <li key={capability} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/20 p-4 text-sm leading-6 text-muted-foreground sm:text-base">
                              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                              <span>{capability}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </article>
                </ScrollRevealAnimation>
              ))}
            </div>
          </div>
        </section>

        <FAQSection faqs={product.faqs} description="Answers to common questions about this product and how it works." />

        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <ScrollRevealAnimation>
              <div className="relative overflow-hidden rounded-[2rem] border border-primary/20 bg-gradient-to-br from-primary/10 via-white/[0.05] to-sky-400/10 p-8 shadow-[0_0_60px_rgba(255,215,0,0.08)] sm:p-14">
                <p className="relative mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">{product.ctaEyebrow}</p>
                <h2 className="relative text-3xl font-bold tracking-tight text-foreground sm:text-5xl">{product.ctaTitle}</h2>
                <p className="relative mx-auto mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">{product.ctaDescription}</p>
                <div className="relative mt-8">
                  <GlowButton variant="primary" onClick={() => document.getElementById('lms-name')?.focus()}>
                    Send an Enquiry
                  </GlowButton>
                </div>
              </div>
            </ScrollRevealAnimation>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default LmsLandingPage;
