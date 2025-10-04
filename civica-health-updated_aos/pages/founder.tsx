// import Layout from '../components/Layout';

// export default function Founder() {
//   return (
//     <Layout title="Founders – Civica Health">
//       <section className="py-24 px-6 text-center">
//         <h2 className="text-4xl font-bold text-sky-700 mb-6">Meet the founders</h2>
//         <p className="max-w-3xl mx-auto text-lg">
//           Our names are Riyan Townsley and Pagkratios Tagkopoulos — we are technologists with a passion for healthcare. CIVIC is our way of having
//           an impact on our community. Thank you for using CIVIC.
//         </p>
//       </section>
//     </Layout>
//   );
// }


import Layout from '../components/Layout';
import Image from 'next/image';

export default function Founder() {
  const founders = [
    {
      name: 'Riyan Townsley',
      email: 'rktownsley@ucdavis.edu',
      image: '/images/riyan.jpg', // Add this image to public/images/
    },
    {
      name: 'Pagkratios Tagkopoulos',
      email: 'pagkratis@gmail.com',
      image: '/images/pagkratios.jpg', // Add this image to public/images/
    },
  ];

  return (
    <Layout title="Founders – Civica Health">
      <section className="py-24 px-6 text-center">
        <h2 className="text-4xl font-bold text-sky-700 mb-6">Meet the Founders</h2>
        <p className="max-w-3xl mx-auto text-lg mb-12">
          Our names are Riyan Townsley and Pagkratios Tagkopoulos — we are technologists with a passion for healthcare. CIVIC is our way of having
          an impact on our community. Thank you for using CIVIC.
        </p>

        <div className="grid sm:grid-cols-2 gap-10 max-w-4xl mx-auto">
          {founders.map((founder) => (
            <div
              key={founder.email}
              className="bg-white shadow rounded-lg p-6 flex flex-col items-center text-center"
              data-aos="fade-up"
            >
              <div className="w-32 h-32 relative mb-4">
                <Image
                  src={founder.image}
                  alt={founder.name}
                  fill
                  className="rounded-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-sky-700">{founder.name}</h3>
              <a
                href={`mailto:${founder.email}`}
                className="text-sm text-gray-600 mt-1 hover:underline"
              >
                {founder.email}
              </a>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
