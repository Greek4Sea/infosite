import Layout from '../components/Layout';

export default function Features() {
  return (
    <Layout title="Features">
      <section className="py-20 px-6 text-center">
        <h2 className="text-3xl font-bold text-blue-700 mb-6">Designed for Simplicity</h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
          {['Easy to use', 'Low maintenance', 'Customizable', 'Modular'].map((feature) => (
            <div key={feature} className="bg-white rounded-lg shadow p-6">
              <h3 className="text-blue-600 font-semibold text-lg mb-2">{feature}</h3>
              <p className="text-sm">CIVIC is built so clinics can spend less time on tech, and more on care.</p>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
