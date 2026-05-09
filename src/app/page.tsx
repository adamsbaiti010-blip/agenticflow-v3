'use client';

import { motion } from 'framer-motion';
import { Bot, Zap, Calendar, MessageSquare, BarChart, Shield } from 'lucide-react';
import WaitlistForm from '@/components/WaitlistForm';

const features = [
  {
    title: 'AI Appointment Booking',
    description: 'Let our agents handle your calendar 24/7 without lifting a finger.',
    icon: Calendar,
  },
  {
    title: 'Customer Support Bots',
    description: 'Instant answers for your customers, reducing your workload by 70%.',
    icon: MessageSquare,
  },
  {
    title: 'Automated Invoicing',
    description: 'Generate and follow up on payments automatically as soon as work is done.',
    icon: BarChart,
  },
  {
    title: 'Autonomous Data Entry',
    description: 'Stop wasting hours on spreadsheets. Our agents sync your data instantly.',
    icon: Zap,
  },
  {
    title: 'Enterprise-Grade Security',
    description: 'Your business data is private, encrypted, and safe with our local-first AI.',
    icon: Shield,
  },
  {
    title: 'Custom Workflows',
    description: 'We build the specific digital workers your unique business needs.',
    icon: Bot,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 overflow-hidden">
      {/* Background Glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-indigo-500/10 blur-[120px] pointer-events-none" />

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-6 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-6">
            Introducing AgenticFlow
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
            Put Your Small Business <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              On Auto-Pilot.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            We build custom AI agents that handle your repetitive tasks, giving you and your team back 20+ hours every week.
          </p>
          <WaitlistForm />
          <p className="mt-6 text-sm text-slate-500">
            Join 50+ businesses currently automating their operations.
          </p>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-indigo-500/30 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Our Simple 3-Step Process</h2>
          <p className="text-slate-400 text-lg">From manual chaos to autonomous growth in weeks.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent -z-10" />
          
          {[
            { step: '01', title: 'Strategy Audit', desc: 'We analyze your workflows to find the highest-impact automation opportunities.' },
            { step: '02', title: 'Custom Build', desc: 'Our engineers build and train agents specifically for your business data and tone.' },
            { step: '03', title: 'Seamless Scale', desc: 'We deploy your agents and provide ongoing optimization to ensure peak performance.' }
          ].map((p, i) => (
            <div key={i} className="bg-slate-900/50 p-8 rounded-2xl border border-white/5 text-center relative">
              <div className="text-5xl font-black text-indigo-500/10 absolute -top-4 left-1/2 -translate-x-1/2">
                {p.step}
              </div>
              <h3 className="text-2xl font-bold mb-4 relative z-10">{p.title}</h3>
              <p className="text-slate-400 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 px-6 text-center bg-white/[0.02]">
        <h2 className="text-3xl font-bold mb-12 text-slate-300">Why Business Owners Choose Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          <div>
            <div className="text-4xl font-bold text-indigo-400 mb-2">20+ hrs</div>
            <p className="text-slate-400 text-sm uppercase tracking-wider font-semibold">Saved Per Week</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-indigo-400 mb-2">70%</div>
            <p className="text-slate-400 text-sm uppercase tracking-wider font-semibold">Cost Reduction</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-indigo-400 mb-2">24/7</div>
            <p className="text-slate-400 text-sm uppercase tracking-wider font-semibold">Always-On Agency</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-6 max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            { q: "Is AI automation expensive?", a: "Most of our clients see a full return on investment within the first 60 days. Our agents often cost 90% less than a full-time employee." },
            { q: "How long does it take to get started?", a: "Our strategy audit takes 48 hours. Most custom agents are deployed and running within 2-3 weeks." },
            { q: "Is my business data safe?", a: "Absolutely. We use local-first or enterprise-grade encrypted models. Your data is never used to train public models." },
            { q: "Do I need to be tech-savvy?", a: "Not at all. We handle all the technical heavy lifting. If you can use an email, you can use our AI agents." }
          ].map((faq, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <h3 className="text-xl font-bold mb-3 text-indigo-300">{faq.q}</h3>
              <p className="text-slate-400">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 text-center max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold mb-6">Ready to scale without the stress?</h2>
        <p className="text-slate-400 mb-10 text-lg">
          Our early access spots are filling up fast. Join the waitlist today to secure your strategy call.
        </p>
        <WaitlistForm />
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center text-slate-500 text-sm">
        &copy; 2026 AgenticFlow AI. All rights reserved.
      </footer>
    </main>
  );
}
