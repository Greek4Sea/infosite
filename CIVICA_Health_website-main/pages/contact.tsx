import Layout from '../components/Layout';

export default function Contact() {
  return (
    <Layout title="Contact Us – Civica Health">
      <section className="py-24 px-6 text-center">
        <h2 className="text-4xl font-bold text-sky-700 mb-6">Contact Us</h2>
        <p className="text-lg mb-8">For questions, feedback, or partnership inquiries, reach out below.</p>
        {/* <form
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
            placeholder="Your Email"
            className="w-full p-3 rounded bg-white text-gray-900 placeholder-gray-500 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            required
          />
          <textarea
            name="message"
            rows={5}
            placeholder="Message"
            className="w-full p-3 rounded bg-white text-gray-900 placeholder-gray-500 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            required
          />
          <button type="submit" className="bg-emerald-500 text-white px-6 py-3 rounded font-semibold hover:bg-emerald-600">
            Send Message
          </button>
        </form> */}
        <form
          className="space-y-4 max-w-md mx-auto"
          onSubmit={async (e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const formData = new FormData(form);
            const res = await fetch('/api/contact', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                name: formData.get('name'),
                email: formData.get('email'),
                message: formData.get('message'),
              }),
            });

            if (res.ok) {
              alert('Message sent!');
              form.reset();
            } else {
              alert('Failed to send message.');
            }
          }}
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
            placeholder="Your Email"
            className="w-full p-3 rounded bg-white text-gray-900 placeholder-gray-500 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            required
          />
          <textarea
            name="message"
            rows={5}
            placeholder="Message"
            className="w-full p-3 rounded bg-white text-gray-900 placeholder-gray-500 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            required
          />
          <button
            type="submit"
            className="bg-emerald-500 text-white px-6 py-3 rounded font-semibold hover:bg-emerald-600"
          >
            Send Message
          </button>
        </form>
      </section>
    </Layout>
  );
}
