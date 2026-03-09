import Layout from '../components/Layout';
import Image from 'next/image';
import { Mail } from 'lucide-react';

const FOUNDERS = [
  {
    name: 'Riyan Townsley',
    role: 'Co-Founder',
    email: 'rktownsley@ucdavis.edu',
    image: '/images/riyan.jpg',
    bio: 'Technologist with a passion for healthcare accessibility and community impact.',
  },
  {
    name: 'Pagkratios Tagkopoulos',
    role: 'Co-Founder',
    email: 'pagkratis@gmail.com',
    image: '/images/pagkratios.jpg',
    bio: 'Engineer driven by the belief that free clinics deserve world-class software.',
  },
];

export default function About() {
  return (
    <Layout title="About — CIVICA Health">
      {/* Hero */}
      <section className="py-20 md:py-28 bg-neutral-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl" data-aos="fade-up">
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-3">
              About Us
            </p>
            <h1 className="text-3xl md:text-4xl font-bold text-primary mb-6">Our Story</h1>
            <p className="text-gray-600 leading-relaxed mb-4">
              CIVICA was born from a simple observation: the clinics doing the most important work
              often have the least access to modern technology. Free clinics across America serve
              millions of patients, yet many still rely on outdated systems — or no system at all.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We set out to change that. CIVICA is built alongside the very people who run these
              clinics, ensuring every feature reflects real needs. Our mission is to empower free
              clinics with tools that are as compassionate and dedicated as the people who use them.
            </p>
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16" data-aos="fade-up">
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-3">
              Leadership
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-primary">Meet the Founders</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {FOUNDERS.map((founder, index) => (
              <div
                key={founder.name}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow"
                data-aos="fade-up"
                data-aos-delay={index * 150}
              >
                <div className="relative w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden ring-4 ring-primary-light">
                  <Image
                    src={founder.image}
                    alt={founder.name}
                    fill
                    className="object-cover"
                    sizes="128px"
                  />
                </div>
                <h3 className="text-xl font-bold text-primary">{founder.name}</h3>
                <p className="text-accent font-medium text-sm mt-1">{founder.role}</p>
                <p className="text-gray-500 text-sm mt-3 leading-relaxed">{founder.bio}</p>
                <a
                  href={`mailto:${founder.email}`}
                  className="inline-flex items-center gap-2 text-sm text-primary hover:text-accent transition-colors mt-4"
                >
                  <Mail size={14} /> {founder.email}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28 bg-neutral-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-primary">What We Believe</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                title: 'Access is Everything',
                desc: 'Technology should never be the barrier to better healthcare. We build free tools for free clinics.',
              },
              {
                title: 'Build With, Not For',
                desc: 'Every feature starts with a real conversation with clinic staff. We don\'t guess — we listen.',
              },
              {
                title: 'Simple Over Complex',
                desc: 'Clinic workers are busy. Our software should save time, not create new tasks to learn.',
              },
            ].map((value, index) => (
              <div
                key={value.title}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <h3 className="text-lg font-semibold text-primary mb-2">{value.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
