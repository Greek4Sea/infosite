import Head from 'next/head'

export default function Home() {
  return (
    <>
      <Head>
        <title>Civica Health</title>
        <meta name="description" content="CIVIC: the future of clinic infrastructure built for impact, accessibility, and care." />
      </Head>
      <main className="min-h-screen bg-white text-gray-900">
        {/* Hero Section */}
        <section className="bg-blue-700 text-white py-20 px-6 text-center">
          <h1 className="text-5xl font-extrabold mb-4">Civica Health</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Transforming clinic technology from the ground up. CIVIC is a purpose-built platform created hand-in-hand with the physicians, students, and staff who power free clinics every day.
          </p>
        </section>

        {/* CIVIC's Mission */}
        <section className="py-16 px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-blue-700 mb-4">Our Mission</h2>
            <p className="text-lg">
              At Civica Health, our mission is to equip free clinics with modern, intuitive software tailored to their needs. CIVIC is designed to eliminate inefficiencies,
              save time, and empower staff and volunteers to focus on what truly matters: delivering care.
            </p>
          </div>
        </section>

        {/* Our Approach */}
        <section className="py-16 px-6 bg-gray-100">
          <div className="max-w-4xl mx-auto space-y-6 text-center">
            <h2 className="text-3xl font-bold text-blue-700">Built With Clinics, Not Just For Them</h2>
            <p>
              CIVIC is grounded in firsthand experience. As the founder of Civica Health, I worked shoulder-to-shoulder with medical staff, students, and volunteers at
              Clínica Tepati — assisting in patient intake, labs, and day-to-day operations to understand where technology could truly help.
            </p>
            <p>
              Every decision in CIVIC&rsquo;s design reflects real workflows, not imagined ones. Piloting at Tepati ensures we continue to refine the platform based on
              what matters most: usability, clarity, and time saved.
            </p>
          </div>
        </section>

        {/* Vision Section */}
        <section className="py-16 px-6 bg-gray-50 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold text-blue-700">A Glimpse Into CIVIC&rsquo;s Future</h2>
            <p>
              CIVIC is more than a single app — it&apos;s a flexible ecosystem of clinic-first tools. Each module is self-contained, customizable, and purpose-built.
            </p>
            <p>
              Whether it&apos;s multilingual intake, referral tracking, inventory logging, or patient education — CIVIC will adapt to how clinics operate, not the other way around.
            </p>
          </div>
        </section>

        {/* Why Clinics Deserve Better */}
        <section className="py-16 px-6 text-center bg-white">
          <div className="max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl font-bold text-blue-700">Why Clinics Deserve Better</h2>
            <p>
              Free clinics are the backbone of community care — yet most are forced to rely on outdated tools like whiteboards and spreadsheets.
              With limited budgets, shifting volunteers, and high stakes, they need tools built with empathy and efficiency in mind.
            </p>
            <p>
              CIVIC brings intentional design and modern technology to the places that need it most.
            </p>
          </div>
        </section>

        {/* What&rsquo;s Next */}
        <section className="py-16 px-6 text-center bg-gray-50">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-blue-700 mb-4">What&rsquo;s Ahead</h2>
            <p className="text-lg">
              CIVIC will be presented at the 2025 Annual Society of Student-Run Free Clinics Conference to over 470 clinics. Through Civica Health,
              the platform will be offered free of charge to student-run and volunteer-based clinics across the country. As CIVIC grows, future versions will integrate AI-driven tools to further assist in clinical workflows, improve efficiency, and enhance decision-making support.
            </p>
          </div>
        </section>

        {/* Meet the Founder */}
        <section className="py-16 px-6 bg-white text-center">
          <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl font-bold text-blue-700">Meet the Founder</h2>
            <p>
              My name is Pagkratios Tagkopoulos, and I founded Civica Health to combine my passion for AI and healthcare into something meaningful.
              I saw firsthand the dedication and chaos within free clinics — and realized that technology, when built with purpose, could make their mission easier to carry.
            </p>
            <p>
              CIVIC is my way of giving back: by building something not for the market, but for the movement.
            </p>
          </div>
        </section>

        {/* Contact Form */}
        <section className="py-16 px-6 bg-gray-100 text-center">
          <div className="max-w-lg mx-auto space-y-6">
            <h2 className="text-3xl font-bold text-blue-700">Interested in CIVIC?</h2>
            <form className="space-y-4" action="https://formspree.io/f/your-form-id" method="POST">
              <input type="text" name="name" placeholder="Your Name" className="w-full p-3 border rounded" required />
              <input type="email" name="email" placeholder="Your Email" className="w-full p-3 border rounded" required />
              <input type="text" name="clinic" placeholder="Your Clinic (Optional)" className="w-full p-3 border rounded" />
              <button type="submit" className="bg-blue-700 text-white py-2 px-6 rounded hover:bg-blue-800">
                Submit Interest
              </button>
            </form>
          </div>
        </section>

        {/* Footer CTA */}
        <footer className="bg-blue-700 text-white py-8 text-center">
          <p className="text-md font-medium">
            Have questions or ideas? <a href="mailto:pagkratis@gmail.com" className="underline">Let&rsquo;s connect</a>.
          </p>
        </footer>
      </main>
    </>
  )
}