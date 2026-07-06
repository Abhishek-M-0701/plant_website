import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Heart, Shield, Users, Award, Globe } from 'lucide-react';
import { FadeUp, Reveal } from '../animations/wrappers';
import { SectionWrapper, Container, Grid } from '../components/layout';

const VALUES = [
  { icon: Leaf, title: 'Sustainably Sourced', desc: 'Every plant is grown with care using eco-friendly practices and sustainable methods.' },
  { icon: Heart, title: 'Passion Driven', desc: 'Our team of plant lovers hand-selects each variety to bring you only the finest greenery.' },
  { icon: Shield, title: 'Quality Guaranteed', desc: 'We stand behind every plant with our freshness guarantee and expert care guides.' },
  { icon: Users, title: 'Community First', desc: 'Join thousands of happy plant parents in our growing community of green enthusiasts.' },
];

const TEAM = [
  { name: 'Priya Sharma', role: 'Founder & Plant Curator', emoji: '🌱' },
  { name: 'Arjun Patel', role: 'Head Horticulturist', emoji: '🌿' },
  { name: 'Meera Gupta', role: 'Customer Experience', emoji: '🌸' },
  { name: 'Rohan Singh', role: 'Logistics & Care', emoji: '🍃' },
];

export default function About() {
  return (
    <main className="min-h-screen pt-24">
      {/* Hero */}
      <SectionWrapper className="relative overflow-hidden">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <FadeUp>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Leaf className="w-4 h-4" /> Our Story
              </span>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h1 className="text-5xl md:text-6xl font-heading font-bold text-text mb-6">
                Bringing Nature{' '}
                <span className="text-primary">Closer to You</span>
              </h1>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="text-lg text-text-muted leading-relaxed">
                We believe every space deserves a touch of green. Born from a love for plants
                and a desire to make plant parenthood accessible, we've been on a mission to
                connect people with nature since 2020.
              </p>
            </FadeUp>
          </div>
        </Container>
      </SectionWrapper>

      {/* Mission */}
      <SectionWrapper>
        <Container>
          <Grid cols={2} className="items-center gap-16">
            <FadeUp>
              <div className="relative">
                <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-[120px]">
                  🌿
                </div>
                <motion.div
                  className="absolute -bottom-4 -right-4 w-24 h-24 rounded-2xl bg-primary/10 backdrop-blur-sm flex items-center justify-center"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Award className="w-10 h-10 text-primary" />
                </motion.div>
              </div>
            </FadeUp>
            <FadeUp delay={0.2}>
              <div>
                <h2 className="text-4xl font-heading font-bold text-text mb-6">
                  Our Mission
                </h2>
                <p className="text-text-muted leading-relaxed mb-4">
                  We're more than just a plant store — we're your partners in creating greener,
                  healthier living spaces. Every plant in our collection is carefully chosen for
                  its beauty, resilience, and ability to thrive in your home.
                </p>
                <p className="text-text-muted leading-relaxed mb-6">
                  From rare tropical specimens to easy-care succulents, we source directly from
                  trusted nurseries and local growers who share our commitment to sustainability.
                </p>
                <div className="flex gap-8">
                  <div>
                    <p className="text-3xl font-bold text-primary">8,000+</p>
                    <p className="text-sm text-text-muted">Plants Delivered</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-primary">1,900+</p>
                    <p className="text-sm text-text-muted">Happy Customers</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-primary">4.9★</p>
                    <p className="text-sm text-text-muted">Average Rating</p>
                  </div>
                </div>
              </div>
            </FadeUp>
          </Grid>
        </Container>
      </SectionWrapper>

      {/* Values */}
      <SectionWrapper className="bg-surface/50">
        <Container>
          <FadeUp>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-heading font-bold text-text mb-4">
                What We Stand For
              </h2>
              <p className="text-text-muted max-w-2xl mx-auto">
                Our values guide everything we do, from sourcing to delivery.
              </p>
            </div>
          </FadeUp>
          <Grid cols={4} className="gap-6">
            {VALUES.map((v, i) => (
              <FadeUp key={v.title} delay={i * 0.1}>
                <div className="group p-8 rounded-3xl bg-surface border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-elegant text-center">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary/20 transition-colors">
                    <v.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-text mb-3">{v.title}</h3>
                  <p className="text-sm text-text-muted leading-relaxed">{v.desc}</p>
                </div>
              </FadeUp>
            ))}
          </Grid>
        </Container>
      </SectionWrapper>

      {/* Team */}
      <SectionWrapper>
        <Container>
          <FadeUp>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-heading font-bold text-text mb-4">
                Meet Our Team
              </h2>
              <p className="text-text-muted max-w-2xl mx-auto">
                The passionate people behind your plant journey.
              </p>
            </div>
          </FadeUp>
          <Grid cols={4} className="gap-6">
            {TEAM.map((member, i) => (
              <FadeUp key={member.name} delay={i * 0.1}>
                <div className="group text-center p-8 rounded-3xl bg-surface border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-elegant">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-4xl mx-auto mb-5">
                    {member.emoji}
                  </div>
                  <h3 className="font-semibold text-text text-lg">{member.name}</h3>
                  <p className="text-sm text-text-muted mt-1">{member.role}</p>
                </div>
              </FadeUp>
            ))}
          </Grid>
        </Container>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper>
        <Container>
          <Reveal>
            <div className="text-center p-16 rounded-3xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20">
              <Globe className="w-12 h-12 text-primary mx-auto mb-6" />
              <h2 className="text-4xl font-heading font-bold text-text mb-4">
                Join Our Green Community
              </h2>
              <p className="text-text-muted max-w-xl mx-auto mb-8">
                Follow us for plant care tips, new arrivals, and exclusive offers.
              </p>
              <a
                href="/shop"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-white rounded-full font-medium hover:bg-primary-hover transition-colors"
              >
                Explore Plants <Leaf className="w-4 h-4" />
              </a>
            </div>
          </Reveal>
        </Container>
      </SectionWrapper>
    </main>
  );
}
