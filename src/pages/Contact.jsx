import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Clock, MessageCircle, Leaf } from 'lucide-react';
import { FadeUp, Reveal } from '../animations/wrappers';
import { SectionWrapper, Container, Grid } from '../components/layout';

const CONTACT_INFO = [
  { icon: Mail, label: 'Email Us', value: 'hello@plantstore.com', href: 'mailto:hello@plantstore.com' },
  { icon: Phone, label: 'Call Us', value: '+91 98765 43210', href: 'tel:+919876543210' },
  { icon: MapPin, label: 'Visit Us', value: 'Green Lane, Bangalore, India', href: '#' },
  { icon: Clock, label: 'Working Hours', value: 'Mon–Sat, 9 AM – 7 PM', href: '#' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <main className="min-h-screen pt-24">
      {/* Hero */}
      <SectionWrapper>
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <FadeUp>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <MessageCircle className="w-4 h-4" /> Get in Touch
              </span>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h1 className="text-5xl md:text-6xl font-heading font-bold text-text mb-6">
                We'd Love to{' '}
                <span className="text-primary">Hear From You</span>
              </h1>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="text-lg text-text-muted leading-relaxed">
                Have a question about a plant, need care advice, or want to collaborate?
                Drop us a message and we'll get back to you within 24 hours.
              </p>
            </FadeUp>
          </div>
        </Container>
      </SectionWrapper>

      {/* Contact Cards */}
      <SectionWrapper className="!pt-0">
        <Container>
          <Grid cols={4} className="gap-6 mb-20">
            {CONTACT_INFO.map((info, i) => (
              <FadeUp key={info.label} delay={i * 0.1}>
                <a
                  href={info.href}
                  className="group block p-6 rounded-3xl bg-surface border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-elegant text-center"
                >
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <info.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-text mb-1">{info.label}</h3>
                  <p className="text-sm text-text-muted">{info.value}</p>
                </a>
              </FadeUp>
            ))}
          </Grid>
        </Container>
      </SectionWrapper>

      {/* Form + Map */}
      <SectionWrapper className="bg-surface/50">
        <Container>
          <Grid cols={2} className="items-start gap-16">
            {/* Form */}
            <FadeUp>
              <div>
                <h2 className="text-3xl font-heading font-bold text-text mb-2">Send a Message</h2>
                <p className="text-text-muted mb-8">Fill out the form and our team will respond promptly.</p>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 rounded-2xl bg-primary/10 text-primary font-medium flex items-center gap-2"
                  >
                    <Leaf className="w-5 h-5" /> Thank you! We'll get back to you soon.
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-text mb-2">Name</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border text-text placeholder:text-text-muted/50 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-text mb-2">Email</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 rounded-xl bg-background border border-border text-text placeholder:text-text-muted/50 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-text mb-2">Subject</label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="What's this about?"
                      className="w-full px-4 py-3 rounded-xl bg-background border border-border text-text placeholder:text-text-muted/50 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-text mb-2">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can help..."
                      className="w-full px-4 py-3 rounded-xl bg-background border border-border text-text placeholder:text-text-muted/50 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-white rounded-full font-medium hover:bg-primary-hover transition-colors"
                  >
                    Send Message <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </FadeUp>

            {/* Decorative / Info Panel */}
            <FadeUp delay={0.2}>
              <div className="p-10 rounded-3xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 h-full flex flex-col justify-center">
                <div className="text-center">
                  <div className="text-[80px] mb-6">🌱</div>
                  <h3 className="text-2xl font-heading font-bold text-text mb-4">
                    Let's Grow Together
                  </h3>
                  <p className="text-text-muted leading-relaxed mb-8">
                    Whether you're a seasoned plant parent or just starting your green journey,
                    we're here to help every step of the way.
                  </p>
                  <div className="space-y-4 text-left max-w-xs mx-auto">
                    {[
                      'Free plant care consultation',
                      'Bulk order & corporate gifting',
                      'Collaboration & partnerships',
                      'Press & media inquiries',
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                        <span className="text-sm text-text-muted">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeUp>
          </Grid>
        </Container>
      </SectionWrapper>
    </main>
  );
}
