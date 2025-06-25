import Layout from '../components/Layout';

export default function Future() {
  return (
    <Layout title="Future – Civica Health">
      <section className="py-24 px-6 text-center">
        <h2 className="text-4xl font-bold text-sky-700 mb-6">The Future of CIVIC</h2>
        <p className="max-w-3xl mx-auto text-lg mb-6">
          Our future is rooted in partnership: we’ll continue growing our ecosystem of tools by listening closely to
          clinic feedback — and building modules they actually need.
        </p>
        <p className="max-w-3xl mx-auto text-lg mb-6">
          At the heart of it all will be ethical AI. From intelligent triage to predictive inventory to smart
          referrals, AI will empower — not replace — the care teams that keep these clinics running.
        </p>
        <p className="max-w-3xl mx-auto text-lg">
          CIVIC aims to become the most widely accessible and adaptable clinic software in the U.S. — especially in
          communities that need it most.
        </p>
      </section>
    </Layout>
  );
}