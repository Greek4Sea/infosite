import Layout from '../components/Layout';

export default function Mission() {
  return (
    <Layout title="Our Mission">
      <section className="py-20 px-6 text-center">
        <h2 className="text-3xl font-bold text-blue-700 mb-6">Empowering Free Clinics</h2>
        <p className="max-w-3xl mx-auto text-lg">
          Free clinics serve the the most vulnerable communities with limited resources. CIVIC exists to support them
          with modern, compassionate, and effective software tools that amplify their impact.
        </p>
      </section>
    </Layout>
  );
}