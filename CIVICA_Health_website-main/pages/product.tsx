// import Layout from '../components/Layout';

// export default function Product() {
//   return (
//     <Layout title="Product – Civica Health">
//       <section className="py-24 px-6 text-center bg-white">
//         <h2 className="text-4xl font-bold text-sky-700 mb-6">Built With — and For — Clinics</h2>
//         <p className="max-w-3xl mx-auto text-lg mb-6">
//           We didn&#39;t guess. We listened. CIVIC was built by embedding in the clinic environment, shadowing doctors,
//           medical students, and volunteers in real time. Every insight we gained became a building block.
//         </p>
//         <p className="max-w-3xl mx-auto text-lg mb-10">
//           From patient intake to referrals and follow-up, we addressed the inefficiencies that clinicians experience
//           daily — crafting simple, reliable tools that feel like they were made just for them.
//         </p>
//         <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
//           {['Easy to use', 'Low maintenance', 'Customizable', 'Modular'].map((label) => (
//             <div key={label} className="bg-gray-50 p-6 rounded-lg shadow">
//               <h3 className="text-sky-700 font-semibold text-lg mb-2">{label}</h3>
//               <p className="text-sm">Built to reduce friction and adapt to each clinic’s reality.</p>
//             </div>
//           ))}
//         </div>
//       </section>
//     </Layout>
//   );
// }


import Layout from '../components/Layout';

export default function Product() {
  const features = [
    {
      title: 'Easy to Use',
      description: 'Simple, intuitive, and quick to learn.',
    },
    {
      title: 'Low Maintenance',
      description: 'Runs smoothly with minimal upkeep.',
    },
    {
      title: 'Customizable',
      description: 'Adapts to your clinic’s unique needs.',
    },
    {
      title: 'Modular',
      description: 'Use only what fits — expand as needed.',
    },
  ];

  return (
    <Layout title="Product – Civica Health">
      <section className="py-24 px-6 text-center bg-white">
        <h2 className="text-4xl font-bold text-sky-700 mb-6">Built With — and For — Clinics</h2>
        <p className="max-w-3xl mx-auto text-lg mb-6">
          We didn&#39;t guess. We listened. CIVIC was built by embedding in the clinic environment, shadowing doctors,
          medical students, and volunteers in real time. Every insight we gained became a building block.
        </p>
        <p className="max-w-3xl mx-auto text-lg mb-10">
          From patient intake to referrals and follow-up, we addressed the inefficiencies that clinicians experience
          daily — crafting simple, reliable tools that feel like they were made just for them.
        </p>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {features.map(({ title, description }, index) => (
            <div
              key={title}
              className="bg-gray-50 p-6 rounded-lg shadow"
              data-aos="fade-up"
              data-aos-delay={index * 100} // staggered animation
            >
              <h3 className="text-sky-700 font-semibold text-lg mb-2">{title}</h3>
              <p className="text-sm text-gray-700">{description}</p>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}

