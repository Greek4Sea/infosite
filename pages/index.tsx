import Head from 'next/head'

export default function Home() {
  return (
    <>
      <Head>
        <title>Civica Health</title>
        <meta name="description" content="CIVIC by Civica Health — mission‑driven infrastructure for America&apos;s free clinics" />
      </Head>

      {/* ================= Navigation ================= */}
      <header className="bg-blue-700 text-white sticky top-0 z-50 shadow">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <span className="font-bold text-lg tracking-wide">Civica&nbsp;Health</span>
          <a href="#interest" className="bg-white text-blue-700 px-4 py-2 rounded font-semibold hover:bg-gray-100 transition">Join&nbsp;the&nbsp;Pilot</a>
        </div>
      </header>

      <main className="text-gray-900">
        {/* ================= Hero ================= */}
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-700 to-blue-500 text-white py-24 px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-6 relative z-10">
            <h1 className="text-5xl font-extrabold leading-tight">CIVIC</h1>
            <p className="text-xl">Purpose‑built clinic software, created alongside the physicians, students, and staff who power free clinics every day.</p>
            <a href="#mission" className="inline-block mt-4 bg-white text-blue-700 font-semibold px-6 py-3 rounded shadow hover:bg-blue-50 transition">Explore&nbsp;the&nbsp;Vision</a>
          </div>
          <div className="absolute inset-0 opacity-10 bg-[url('/grid.svg')] bg-center bg-cover"></div>
        </section>

        {/* ================= Mission ================= */}
        <section id="mission" className="py-20 px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl font-bold text-blue-700">Our Mission</h2>
            <p className="text-lg">Empower America&apos;s free clinics with intuitive, affordable technology that streamlines care, saves precious volunteer hours, and meets patients where they are.</p>
          </div>
        </section>

        {/* ================= Approach ================= */}
        <section className="py-20 px-6 bg-gray-100">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-blue-700">Built <span className="underline decoration-wavy">with</span> Clinics</h2>
              <p>CIVIC was born inside Clínica&nbsp;Tepati — refined through hands‑on experience in intake, labs, and follow‑up. Every feature flows from direct observation and continuous feedback.</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Embedded workflow studies</li>
                <li>Rapid prototyping &amp; iterative pilots</li>
                <li>Volunteer‑first UX testing</li>
              </ul>
            </div>
            <div className="bg-white rounded-lg shadow p-8 text-center space-y-4">
              <h3 className="font-semibold text-lg text-blue-700">Key Principles</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="p-4 rounded bg-gray-50">Modular</div>
                <div className="p-4 rounded bg-gray-50">Multilingual</div>
                <div className="p-4 rounded bg-gray-50">Secure</div>
                <div className="p-4 rounded bg-gray-50">Low‑maintenance</div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= Vision ================= */}
        <section className="py-20 px-6 text-center bg-gray-50">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold text-blue-700">Looking Ahead</h2>
            <p className="text-lg">CIVIC will evolve into a flexible ecosystem of plug‑and‑play modules — from multilingual intake to AI‑powered triage support — each clinic activating only what they need.</p>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div className="p-6 bg-white rounded-lg shadow">
                <h4 className="font-semibold text-blue-600 mb-2">Feedback‑Driven Modules</h4>
                <p className="text-sm">New tools released continuously based on real clinic feedback.</p>
              </div>
              <div className="p-6 bg-white rounded-lg shadow">
                <h4 className="font-semibold text-blue-600 mb-2">Low‑Maintenance Design</h4>
                <p className="text-sm">Cloud‑hosted, lightweight, and effortless to keep running.</p>
              </div>
              <div className="p-6 bg-white rounded-lg shadow">
                <h4 className="font-semibold text-blue-600 mb-2">AI Insights (Future)</h4>
                <p className="text-sm">Surface trends and decision support while protecting privacy.</p>
              </div>
            </div>
              <div className="p-6 bg-white rounded-lg shadow">
                <h4 className="font-semibold text-blue-600 mb-2">Referral Navigator</h4>
                <p className="text-sm">Ensure patients never fall through the cracks post‑visit.</p>
              </div>
              <div className="p-6 bg-white rounded-lg shadow">
                <h4 className="font-semibold text-blue-600 mb-2">AI Insights (Future)</h4>
                <p className="text-sm">Surface trends and decision support while protecting privacy.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= Why Better ================= */}
        <section className="py-20 px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl font-bold text-blue-700">Why Clinics Deserve Better</h2>
            <p>Whiteboards, spreadsheets, and makeshift solutions can&apos;t keep pace with today&apos;s care demands. Clinics deserve tools that are as dedicated as their volunteers.</p>
          </div>
        </section>

        {/* ================= Roadmap ================= */}
        <section className="py-20 px-6 bg-gray-100 text-center">
          <div className="max-w-4xl mx-auto space-y-10">
            <h2 className="text-3xl font-bold text-blue-700">Roadmap</h2>
            <div className="relative border-l-2 border-blue-200 pl-8 space-y-8 text-left">
              <div>
                <span className="absolute -left-3 top-1.5 h-3 w-3 rounded-full bg-blue-700"></span>
                <h4 className="font-semibold">2024 — Prototype at Clínica&nbsp;Tepati</h4>
                <p className="text-sm">Hands‑on pilot and workflow validation.</p>
              </div>
              <div>
                <span className="absolute -left-3 top-1.5 h-3 w-3 rounded-full bg-blue-700"></span>
                <h4 className="font-semibold">Oct&nbsp;2025 — National Debut</h4>
                <p className="text-sm">Presenting at the Society of Student‑Run Free Clinics Conference (470+ clinics).</p>
              </div>
              <div>
                <span className="absolute -left-3 top-1.5 h-3 w-3 rounded-full bg-blue-700"></span>
                <h4 className="font-semibold">2026 — Wider Adoption</h4>
                <p className="text-sm">Open‑source modules, AI pilots, and multi‑clinic collaborations.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= Founder ================= */}
        <section className="py-20 px-6 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold text-blue-700">Meet the Founder</h2>
            <p>I&apos;m Pagkratios&nbsp;Tagkopoulos, a technologist driven by the belief that equitable healthcare starts with empowering those on the front lines. CIVIC is my commitment to turning that belief into sustainable impact.</p>
          </div>
        </section>

        {/* ================= Interest Form ================= */}
        <section id="interest" className="py-20 px-6 bg-blue-700 text-white text-center">
          <div className="max-w-lg mx-auto space-y-6">
            <h2 className="text-3xl font-bold">Join the Pilot</h2>
            <p className="text-lg">Ready to shape the future of clinic tech? Register your interest below.</p>
            <form className="space-y-4" action="https://formsubmit.co/pagkratis@gmail.com" method="POST">
              <input type="hidden" name="_subject" value="New CIVIC Pilot Inquiry" />
              <input type="text" name="name" placeholder="Name" className="w-full p-3 rounded text-gray-900" required />
              <input type="email" name="email" placeholder="Email" className="w-full p-3 rounded text-gray-900" required />
              <input type="text" name="clinic" placeholder="Clinic (Optional)" className="w-full p-3 rounded text-gray-900" />
              <button type="submit" className="bg-yellow-400 text-blue-900 font-semibold px-6 py-3 rounded hover:bg-yellow-500 transition">Submit</button>
            </form>
          </div>
        </section>
      </main>

      {/* ================= Footer ================= */}
      <footer className="bg-gray-900 text-gray-400 text-center py-6 text-sm">
        <p>
          © {new Date().getFullYear()} Civica Health — Built with compassion &amp; code.
        </p>
      </footer>
    </>
  );
}
