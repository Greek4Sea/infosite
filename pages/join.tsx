import Layout from '../components/Layout';

export default function Join() {
  return (
    <Layout title="Join the Pilot – Civica Health">
      <section className="py-24 px-6 bg-sky-700 text-white text-center">
        <h2 className="text-4xl font-bold mb-4">Join the Pilot</h2>
        <p className="text-lg mb-8">Help shape the future of free clinic software. Sign up below.</p>
        <form
          className="space-y-4 max-w-md mx-auto"
          action="https://formspree.io/f/xzzgkebz"
          method="POST"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="w-full p-3 rounded bg-white text-gray-900 placeholder-gray-500 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full p-3 rounded bg-white text-gray-900 placeholder-gray-500 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            required
          />
          <input
            type="text"
            name="clinic"
            placeholder="Clinic (optional)"
            className="w-full p-3 rounded bg-white text-gray-900 placeholder-gray-500 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <button type="submit" className="bg-white text-sky-700 px-6 py-3 rounded font-semibold hover:bg-sky-100">
            Submit
          </button>
        </form>
      </section>
    </Layout>
  );
}
