import Layout from '../components/Layout';
import { useState, FormEvent } from 'react';
import { CheckCircle, Zap, MessageSquare, DollarSign } from 'lucide-react';

const BENEFITS = [
  { icon: Zap, text: 'Early access to all new features' },
  { icon: MessageSquare, text: 'Direct feedback channel with our team' },
  { icon: DollarSign, text: 'Free forever — no strings attached' },
];

export default function Join() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      clinic: (form.elements.namedItem('clinic') as HTMLInputElement).value,
    };

    try {
      const res = await fetch('/api/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <Layout title="Join the Pilot — CIVICA Health">
      {/* Hero + Form */}
      <section className="relative bg-gradient-to-br from-primary via-primary-dark to-[#071E3B] text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-72 h-72 bg-accent rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left: Info */}
            <div data-aos="fade-right">
              <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-3">
                Pilot Program
              </p>
              <h1 className="text-3xl md:text-4xl font-extrabold leading-tight mb-6">
                Help Shape the Future of Clinic Software
              </h1>
              <p className="text-white/70 leading-relaxed mb-10">
                Join our pilot program and get early access to CIVICA. Your feedback directly
                shapes the features we build next.
              </p>
              <div className="space-y-4">
                {BENEFITS.map((benefit) => {
                  const Icon = benefit.icon;
                  return (
                    <div key={benefit.text} className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon size={16} className="text-accent" />
                      </div>
                      <span className="text-white/80 text-sm">{benefit.text}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Form Card */}
            <div data-aos="fade-left">
              {status === 'success' ? (
                <div className="bg-white rounded-2xl p-10 shadow-2xl text-center">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} className="text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold text-primary mb-2">You&apos;re In!</h3>
                  <p className="text-gray-500">
                    Thanks for joining the pilot. We&apos;ll be in touch soon with next steps.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-white rounded-2xl p-8 shadow-2xl space-y-5"
                >
                  <h3 className="text-xl font-bold text-primary mb-1">Sign Up for the Pilot</h3>
                  <p className="text-sm text-gray-500 mb-2">
                    Fill out the form below and we&apos;ll get you set up.
                  </p>
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                      placeholder="john@clinic.org"
                    />
                  </div>
                  <div>
                    <label htmlFor="clinic" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Clinic Name <span className="text-gray-400">(optional)</span>
                    </label>
                    <input
                      id="clinic"
                      name="clinic"
                      type="text"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                      placeholder="e.g. Clinica Tepati"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full bg-accent text-white py-3.5 rounded-lg font-semibold hover:bg-accent-hover transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'sending' ? 'Submitting...' : 'Join the Pilot'}
                  </button>

                  {status === 'error' && (
                    <p className="text-red-500 text-sm text-center font-medium">
                      Something went wrong. Please try again.
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
