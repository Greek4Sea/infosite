import Layout from '../components/Layout';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  Zap,
  Settings,
  Palette,
  Layers,
  ArrowRight,
  ChevronDown,
} from 'lucide-react';

const FEATURES = [
  {
    icon: Zap,
    title: 'Easy to Use',
    description:
      'Intuitive interfaces designed for clinic staff — no training manual needed. Get started in minutes, not weeks.',
  },
  {
    icon: Settings,
    title: 'Low Maintenance',
    description:
      'Cloud-hosted and automatically updated. Focus on patients, not IT. Zero server management required.',
  },
  {
    icon: Palette,
    title: 'Customizable',
    description:
      'Tailor workflows, forms, and dashboards to match how your clinic actually operates. Your clinic, your way.',
  },
  {
    icon: Layers,
    title: 'Modular',
    description:
      'Start with what you need, add modules as you grow. Inventory, scheduling, referrals — pick and choose.',
  },
];

const MILESTONES = [
  {
    year: '2024',
    title: 'Prototype Launch',
    description: 'First version developed and tested at Clinica Tepati in Sacramento.',
  },
  {
    year: 'Oct 2025',
    title: 'National Debut',
    description: 'Public launch with pilot program open to free clinics across the country.',
  },
  {
    year: 'Mar 2026',
    title: 'Team Milestone',
    description: 'Grew our team to a total of 15 people.',
  },
  {
    year: '2026',
    title: 'Scale Nationwide',
    description: 'Expand to clinics in all 50 states with advanced AI-powered features.',
  },
];

function useCounter(target: number, step: number, intervalMs: number) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, intervalMs);
    return () => clearInterval(timer);
  }, [target, step, intervalMs]);
  return count;
}

export default function Home() {
  const clinicCount = useCounter(3, 1, 400);
  const userCount = useCounter(200, 5, 30);

  return (
    <Layout title="CIVICA Health — Modern Software for Free Clinics">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary via-primary-dark to-[#071E3B] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-blue-400 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-28 md:py-40">
          <div className="max-w-3xl">
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6"
              data-aos="fade-up"
            >
              Where Medicine Meets
              <span className="text-accent"> Computer Science</span>
            </h1>
            <p
              className="text-lg md:text-xl text-white/80 leading-relaxed mb-10 max-w-2xl"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              CIVICA bridges clinical care and cutting-edge technology — building purpose-built
              software that empowers free clinics to deliver better outcomes for underserved communities.
            </p>
            <div
              className="flex flex-wrap gap-4"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <Link
                href="/join"
                className="inline-flex items-center gap-2 bg-accent text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-accent-hover transition-all shadow-lg shadow-accent/25"
              >
                Join the Pilot <ArrowRight size={18} />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-white/10 transition-all"
              >
                Learn More <ChevronDown size={18} />
              </a>
            </div>
          </div>

          {/* Stats */}
          <div
            className="mt-20 grid grid-cols-2 gap-6 max-w-xs"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            {[
              { value: `${clinicCount}+`, label: 'Clinics' },
              { value: `${userCount}+`, label: 'Users' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold">{stat.value}</p>
                <p className="text-sm text-white/60 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem / Solution */}
      <section className="py-20 md:py-28 bg-neutral-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div data-aos="fade-right">
              <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-3">
                Our Mission
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
                Bridging Medicine &amp; Technology
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                CIVICA sits at the intersection of medicine and computer science — applying modern
                software engineering to the real-world challenges that free clinics face every day.
                From patient intake to inventory management, we translate clinical workflows into
                elegant, reliable technology.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our team combines healthcare expertise with deep technical knowledge, building tools
                shaped by the people who use them. We believe the most impactful software is born
                from listening first and coding second.
              </p>
            </div>
            <div data-aos="fade-left" className="space-y-5">
              {[
                { label: 'Clinical Expertise', desc: 'Designed in collaboration with healthcare professionals to reflect real clinical workflows.' },
                { label: 'Computer Science Rigor', desc: 'Built with modern engineering practices — reliable, scalable, and maintainable by design.' },
                { label: 'Community-Driven', desc: 'Every feature shaped by direct feedback from clinic staff and volunteers on the ground.' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
                >
                  <h3 className="font-semibold text-primary mb-1">{item.label}</h3>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16" data-aos="fade-up">
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-3">
              Features
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-primary">
              Designed for Simplicity
            </h2>
            <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
              Powerful tools that stay out of the way. Every feature is built to save time and reduce
              complexity for busy clinic teams.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md hover:border-accent/20 transition-all group"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="w-12 h-12 bg-primary-light rounded-xl flex items-center justify-center mb-5 group-hover:bg-accent/10 transition-colors">
                    <Icon size={24} className="text-primary group-hover:text-accent transition-colors" />
                  </div>
                  <h3 className="text-lg font-semibold text-primary mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section id="roadmap" className="py-20 md:py-28 bg-neutral-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16" data-aos="fade-up">
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-3">
              Roadmap
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-primary">Our Journey</h2>
          </div>
          <div className="max-w-2xl mx-auto">
            {MILESTONES.map((milestone, index) => (
              <div
                key={milestone.year}
                className="flex gap-6 mb-10 last:mb-0"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 bg-accent rounded-full ring-4 ring-accent/20 flex-shrink-0" />
                  {index < MILESTONES.length - 1 && (
                    <div className="w-0.5 bg-accent/20 flex-grow mt-2" />
                  )}
                </div>
                <div className="pb-10">
                  <span className="text-xs font-semibold text-accent uppercase tracking-wider">
                    {milestone.year}
                  </span>
                  <h3 className="text-xl font-bold text-primary mt-1">{milestone.title}</h3>
                  <p className="text-gray-500 mt-1">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="max-w-4xl mx-auto px-6 text-center" data-aos="zoom-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to transform your clinic?
          </h2>
          <p className="text-lg text-white/70 mb-10 max-w-2xl mx-auto">
            Join our pilot program and help shape the future of free clinic software. It&apos;s
            free, forever.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/join"
              className="inline-flex items-center gap-2 bg-accent text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-accent-hover transition-all shadow-lg shadow-accent/25"
            >
              Join the Pilot <ArrowRight size={18} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-white/10 transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
