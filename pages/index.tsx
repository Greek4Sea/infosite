import Layout from '../components/Layout';
import { useEffect, useState } from 'react';

export default function Home() {
  const [clinicCount, setClinicCount] = useState(0);

  useEffect(() => {
    const target = 1; // You can adjust this number as needed
    let current = 0;
    const interval = setInterval(() => {
      current += 1;
      setClinicCount(current);
      if (current >= target) clearInterval(interval);
    }, 80);
    return () => clearInterval(interval);
  }, []);

  return (
    <Layout title="Mission – Civica Health">
      <section className="py-24 px-6 text-center">
        <h1 className="text-4xl font-bold text-sky-700 mb-6">Our Mission</h1>
        <p className="max-w-3xl mx-auto text-lg mb-4">
          CIVIC exists to support America’s free clinics — providing modern, compassionate infrastructure to those
          who care for the underserved. We believe healthcare should be accessible, efficient, and empowering.
        </p>
        <p className="max-w-3xl mx-auto text-lg mb-8">
          This project is driven by a simple truth: those who serve deserve the best tools. Our goal is to build
          alongside the very people who run clinics — letting their day-to-day needs shape every feature we create.
        </p>
        <div className="mt-10">
          <h2 className="text-2xl font-semibold text-sky-700">Clinics Using CIVIC</h2>
          <p className="text-5xl font-bold text-gray-800 mt-2">{clinicCount}</p>
        </div>
      </section>
    </Layout>
  );
}