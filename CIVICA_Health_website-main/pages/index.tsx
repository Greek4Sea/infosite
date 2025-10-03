import Layout from '../components/Layout';
import { useEffect, useState } from 'react';

export default function Home() {
  const [clinicCount, setClinicCount] = useState(0);
  const [userCount, setUserCount] = useState(0);
  const [clinicComplete, setClinicComplete] = useState(false);
  const [userComplete, setUserComplete] = useState(false);

  useEffect(() => {
    let clinicCurrent = 0;
    let userCurrent = 0;
    const clinicTarget = 2;
    const userTarget = 80;

    const interval = setInterval(() => {
      if (clinicCurrent < clinicTarget) {
        clinicCurrent += 1;
        setClinicCount(clinicCurrent);
      } else {
        setClinicComplete(true);
      }

      if (userCurrent < userTarget) {
        userCurrent += 5; // Faster increment for a higher number
        setUserCount(Math.min(userCurrent, userTarget));
      } else {
        setUserComplete(true);
      }

      if (clinicCurrent >= clinicTarget && userCurrent >= userTarget) {
        clearInterval(interval);
      }
    }, 25);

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
        <div className="mt-12 flex flex-col sm:flex-row justify-center gap-12">
          <div>
            <h2 className="text-2xl font-semibold text-sky-700">CIVIC Clinics</h2>
            <p className="text-5xl font-bold text-gray-800 mt-2">
              {clinicCount}
              {clinicComplete}
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-sky-700">CIVIC Users</h2>
            <p className="text-5xl font-bold text-gray-800 mt-2">
              {userCount}
              {userComplete}
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
