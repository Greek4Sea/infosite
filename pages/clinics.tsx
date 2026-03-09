import Layout from '../components/Layout';
import Link from 'next/link';
import { MapPin, ExternalLink } from 'lucide-react';

const CLINICS = [
  {
    name: 'Clínica Tepati',
    location: 'Sacramento, CA',
    description:
      'A student-run free clinic at UC Davis serving the Latino community in Sacramento. Clínica Tepati provides primary care, dental, and mental health services to uninsured and underserved patients.',
    tags: ['Primary Care', 'Dental', 'Mental Health'],
  },
  {
    name: 'Knights Landing Community Clinic',
    location: 'Knights Landing, CA',
    description:
      'A rural free clinic serving the agricultural community of Knights Landing and surrounding Yolo County. Providing essential primary care to farmworkers and low-income families in an underserved region.',
    tags: ['Primary Care', 'Rural Health', 'Farmworker Health'],
  },
];

export default function Clinics() {
  return (
    <Layout title="Our Clinics — CIVICA Health">
      {/* Hero */}
      <section className="py-20 md:py-28 bg-neutral-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl" data-aos="fade-up">
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-3">
              Partners
            </p>
            <h1 className="text-3xl md:text-4xl font-bold text-primary mb-6">
              Our Partner Clinics
            </h1>
            <p className="text-gray-600 leading-relaxed">
              CIVICA is built in direct partnership with free clinics on the ground. These are the
              clinics that shape our software — their workflows, their challenges, and their patients
              drive every decision we make.
            </p>
          </div>
        </div>
      </section>

      {/* Clinics Grid */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {CLINICS.map((clinic, index) => (
              <div
                key={clinic.name}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md hover:border-accent/20 transition-all"
                data-aos="fade-up"
                data-aos-delay={index * 150}
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h2 className="text-xl font-bold text-primary">{clinic.name}</h2>
                    <div className="flex items-center gap-1.5 text-gray-400 text-sm mt-1">
                      <MapPin size={14} />
                      <span>{clinic.location}</span>
                    </div>
                  </div>
                  <div className="w-10 h-10 bg-primary-light rounded-xl flex items-center justify-center flex-shrink-0">
                    <ExternalLink size={18} className="text-primary" />
                  </div>
                </div>
                <p className="text-gray-500 leading-relaxed mb-6">{clinic.description}</p>
                <div className="flex flex-wrap gap-2">
                  {clinic.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-primary-light text-primary text-xs font-medium rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — become a partner */}
      <section className="py-20 md:py-28 bg-neutral-light">
        <div className="max-w-3xl mx-auto px-6 text-center" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Is Your Clinic Next?
          </h2>
          <p className="text-gray-500 mb-8">
            We&apos;re actively expanding our pilot program. If you run or work at a free clinic
            and want to bring CIVICA to your team, we&apos;d love to hear from you.
          </p>
          <Link
            href="/join"
            className="inline-flex items-center gap-2 bg-accent text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-accent-hover transition-all shadow-lg shadow-accent/25"
          >
            Join the Pilot
          </Link>
        </div>
      </section>
    </Layout>
  );
}
