import Layout from '../components/Layout';

export default function Roadmap() {
  return (
    <Layout title="Roadmap">
      <section className="py-20 px-6 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold text-blue-700 mb-10">Our Roadmap</h2>
        <div className="max-w-4xl mx-auto space-y-8 text-left">
          <div>
            <h4 className="font-semibold">2024 — Prototype at Clínica Tepati</h4>
            <p className="text-sm">Hands-on development and feedback in a real clinic setting.</p>
          </div>
          <div>
            <h4 className="font-semibold">Oct 2025 — National Debut</h4>
            <p className="text-sm">Unveiling at the Society of Student-Run Free Clinics Annual Conference.</p>
          </div>
          <div>
            <h4 className="font-semibold">2026 — Scale Nationwide</h4>
            <p className="text-sm">Expanding to more clinics and evolving features based on continuous input.</p>
          </div>
        </div>
      </section>
    </Layout>
  );
}