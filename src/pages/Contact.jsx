import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Clock, MessageCircle, Sparkles, ChevronDown, CheckCircle2 } from 'lucide-react';
import { SectionWrapper, Container, Grid, Flex } from '../components/layout';
import Button from '../components/ui/Button';

const CONTACT_INFO = [
  { icon: Mail, label: 'Email Us', value: 'support@greennest.in', href: 'mailto:support@greennest.in' },
  { icon: Phone, label: 'Call Us', value: '+91 90352 05357', href: 'tel:+919035205357' },
  { icon: MessageCircle, label: 'WhatsApp Support', value: 'Chat with plant expert', href: 'https://wa.me/919035205357?text=Hello%20GreenNest!%20I%20have%20an%20inquiry%20regarding%20my%20order.' },
  { icon: Clock, label: 'Working Hours', value: 'Mon–Sat, 9 AM – 7 PM IST', href: '#' },
];

const CONTACT_FAQs = [
  { q: 'Do you deliver all across India?', a: 'Yes! We ship all our indoor, outdoor, and medicinal plants safely to all major Indian cities. Each plant is packed in our proprietary leaf-safe shipping capsule to prevent dry roots.' },
  { q: 'How does the plant damage replacement policy work?', a: 'We offer a 100% Transit Guarantee. If your plant arrives damaged or with broken pots, simply send a photo to our WhatsApp support number (+91 90352 05357) within 24 hours for a free replacement.' },
  { q: 'Can I customize a gift note or matka pot?', a: 'Absolutely. We offer custom soil pots, message cards, and corporate packaging. Contact us on WhatsApp or write details inside your order inquiry message.' }
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | GreenNest Premium Plant Nursery</title>
        <meta name="description" content="Reach the GreenNest customer care team. Speak to our nursery doctor or place organic bulk plant orders." />
      </Helmet>

      {/* ─── HERO SECTION ─── */}
      <section className="relative min-h-[50vh] flex items-center pt-32 pb-20 bg-gradient-to-br from-[#08130C] via-[#102019] to-[#040d06] text-white overflow-hidden">
        {/* Glow blobs */}
        <div className="absolute top-10 left-10 w-96 h-96 bg-primary/20 rounded-full blur-[100px]" />
        
        <Container className="relative z-10 text-center max-w-3xl mx-auto space-y-6">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/10 text-[#81C784] font-bold text-xs uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> 24/7 Organic Assistance
          </span>
          <h1 className="text-5xl md:text-7xl font-heading font-extrabold tracking-tight leading-[1.1]">
            Let's Start a Conversation
          </h1>
          <p className="text-lg text-white/80 max-w-xl mx-auto leading-relaxed">
            Have a question about a rare species, bulk orders, or shipping timelines? Connect with our premium horticulture experts.
          </p>
        </Container>
      </section>

      {/* ─── CONTACT CARDS ─── */}
      <section className="py-16 bg-background relative -mt-10 z-20">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CONTACT_INFO.map((info, i) => (
              <motion.a
                key={i}
                href={info.href}
                whileHover={{ y: -8 }}
                className="group block p-6 rounded-[2.2rem] bg-surface border border-border shadow-soft hover:shadow-elegant transition-all text-center"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <info.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-text text-sm mb-1">{info.label}</h3>
                <p className="text-xs text-text-muted font-semibold leading-relaxed line-clamp-1">{info.value}</p>
              </motion.a>
            ))}
          </div>
        </Container>
      </section>

      {/* ─── FORM + MAPS SECTION ─── */}
      <section className="py-20 bg-[#F8FAF7] border-y border-border">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Form Column */}
            <div className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-border shadow-soft space-y-6">
              <div>
                <h2 className="text-3xl font-heading font-extrabold text-text">Send Message</h2>
                <p className="text-xs text-text-muted mt-1 font-medium">We usually respond to botanical inquiries within 3–4 hours.</p>
              </div>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-5 bg-primary/10 border border-primary/25 rounded-2xl text-center space-y-2 text-[#81C784]"
                  >
                    <CheckCircle2 className="w-10 h-10 mx-auto" />
                    <h4 className="font-bold text-base text-text">Inquiry Succeeded</h4>
                    <p className="text-xs text-text-muted">Your message was routed to the GreenNest greenhouse doctor.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">Your Name</label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="e.g. Abhi"
                          className="w-full px-4 py-3 bg-background border border-border focus:border-primary rounded-xl outline-none text-sm transition-all"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">Your Email</label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          className="w-full px-4 py-3 bg-background border border-border focus:border-primary rounded-xl outline-none text-sm transition-all"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">Subject</label>
                      <input
                        type="text"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        placeholder="e.g. Bulk Monstera delivery query"
                        className="w-full px-4 py-3 bg-background border border-border focus:border-primary rounded-xl outline-none text-sm transition-all"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">Message</label>
                      <textarea
                        rows={4}
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Write details of your question..."
                        className="w-full px-4 py-3 bg-background border border-border focus:border-primary rounded-xl outline-none text-sm transition-all resize-none"
                        required
                      />
                    </div>

                    <Button type="submit" size="lg" className="rounded-full w-full bg-primary hover:bg-primary-hover text-white font-bold text-xs py-4">
                      Submit Botanical Inquiry
                    </Button>
                  </form>
                )}
              </AnimatePresence>
            </div>

            {/* Google Maps Column */}
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-heading font-extrabold text-text">Our Greenhouse Nursery</h2>
                <p className="text-xs text-text-muted mt-1 font-medium">Located in Indiranagar, Bengaluru. Come visit us for a tea.</p>
              </div>

              {/* Styled Maps Iframe Wrapper */}
              <div className="relative aspect-[4/3] w-full rounded-[2.5rem] overflow-hidden border border-border shadow-soft bg-white">
                <iframe
                  title="GreenNest Greenhouse Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0016147492984!2d77.6387!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae16a6bb45564b%3A0xe543e57b98d3d9e8!2sIndiranagar%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
                  className="absolute inset-0 w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-500"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ─── FAQs ACCORDION ─── */}
      <section className="py-24 bg-white">
        <Container className="max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-extrabold text-text mb-4">
              Help Center & FAQs
            </h2>
            <p className="text-sm text-text-muted">
              Quick answers about shipping logistics, payments, and our transit leaf guarantees.
            </p>
          </div>

          <div className="space-y-4">
            {CONTACT_FAQs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div 
                  key={idx} 
                  className="bg-background rounded-3xl border border-border/85 overflow-hidden transition-all duration-300 shadow-soft"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                  >
                    <span className="font-heading font-bold text-text text-base">{faq.q}</span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      className="text-primary shrink-0 ml-4"
                    >
                      <ChevronDown className="w-5 h-5 text-primary" />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-6 pt-1 border-t border-border/40 text-sm text-text-muted leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
