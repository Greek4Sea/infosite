import Layout from '../components/Layout';
import Link from 'next/link';
import { Handshake, Brain, Globe, ArrowRight } from 'lucide-react';

const VISION_CARDS = [
  {
    icon: Handshake,
    title: 'Partnership-First Growth',
    description:
      'We\'ll continue growing our ecosystem of tools by listening closely to clinic feedback — and building modules they actually need. Every partnership makes CIVICA stronger.',
  },
  {
    icon: Brain,
    title: 'Ethical AI Integration',
    description:
      'From intelligent triage to predictive inventory to smart referrals, AI will empower — not replace — the care teams that keep these clinics running.',
  },
  {
    icon: Globe,
    title: 'Nationwide Accessibility',
    description:
      'CIVICA aims to become the most widely accessible and adaptable clinic software in the U.S. — especially in communities that need it most.',
  },
];

export default function Future() {
  return (
    <Layout title="Vision — CIVICA Health">
      {/* Hero */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-primary via-primary-dark to-[#071E3B] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl" data-aos="fade-up">
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-3">
              Our Vision
            </p>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-6">
              The Future of CIVICA
            </h1>
            <p className="text-lg text-white/70 leading-relaxed">
              We&apos;re building more than software — we&apos;re building a movement to ensure
              every free clinic in America has access to modern, dignified technology.
            </p>
          </div>
        </div>
      </section>

      {/* Vision Cards */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {VISION_CARDS.map((card, index) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md hover:border-accent/20 transition-all group"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="w-14 h-14 bg-primary-light rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/10 transition-colors">
                    <Icon
                      size={28}
                      className="text-primary group-hover:text-accent transition-colors"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-3">{card.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{card.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-neutral-light">
        <div className="max-w-3xl mx-auto px-6 text-center" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Be Part of the Future
          </h2>
          <p className="text-gray-500 mb-8">
            Join our pilot program and help shape what clinic software should look like.
          </p>
          <Link
            href="/join"
            className="inline-flex items-center gap-2 bg-accent text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-accent-hover transition-all shadow-lg shadow-accent/25"
          >
            Join the Pilot <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
