// import Layout from '../components/Layout';

// export default function Join() {
//   return (
//     <Layout title="Join the Pilot – Civica Health">
//       <section className="py-24 px-6 bg-sky-700 text-white text-center">
//         <h2 className="text-4xl font-bold mb-4">Join the Pilot</h2>
//         <p className="text-lg mb-8">Help shape the future of free clinic software. Sign up below.</p>
//         <form
//           className="space-y-4 max-w-md mx-auto"
//           action="https://formspree.io/f/xzzgkebz"
//           method="POST"
//         >
//           <input
//             type="text"
//             name="name"
//             placeholder="Your Name"
//             className="w-full p-3 rounded bg-white text-gray-900 placeholder-gray-500 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
//             required
//           />
//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             className="w-full p-3 rounded bg-white text-gray-900 placeholder-gray-500 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
//             required
//           />
//           <input
//             type="text"
//             name="clinic"
//             placeholder="Clinic (optional)"
//             className="w-full p-3 rounded bg-white text-gray-900 placeholder-gray-500 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
//           />
//           <button type="submit" className="bg-white text-sky-700 px-6 py-3 rounded font-semibold hover:bg-sky-100">
//             Submit
//           </button>
//         </form>
//       </section>
//     </Layout>
//   );
// }



import Layout from '../components/Layout';
import { useState } from 'react';

export default function Join() {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  return (
    <Layout title="Join the Pilot – Civica Health">
      <section className="py-24 px-6 bg-sky-700 text-white text-center">
        <h2 className="text-4xl font-bold mb-4">Join the Pilot</h2>
        <p className="text-lg mb-8">Help shape the future of free clinic software. Sign up below.</p>

        <form
          className="space-y-4 max-w-md mx-auto"
          onSubmit={async (e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const formData = new FormData(form);

            const res = await fetch('/api/join', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                name: formData.get('name'),
                email: formData.get('email'),
                clinic: formData.get('clinic'),
              }),
            });

            if (res.ok) {
              setStatus('success');
              form.reset();
            } else {
              setStatus('error');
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
          <button
            type="submit"
            className="bg-white text-sky-700 px-6 py-3 rounded font-semibold hover:bg-sky-100"
          >
            Submit
          </button>

          {status === 'success' && (
            <p className="text-emerald-300 font-medium pt-2">Thanks! We’ll be in touch soon.</p>
          )}
          {status === 'error' && (
            <p className="text-red-300 font-medium pt-2">Something went wrong. Try again.</p>
          )}
        </form>
      </section>
    </Layout>
  );
}
