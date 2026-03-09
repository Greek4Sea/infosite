import Link from 'next/link';
import Head from 'next/head';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { ReactNode, useState, useEffect } from 'react';
import { Menu, X, Mail } from 'lucide-react';

type LayoutProps = {
  children: ReactNode;
  title?: string;
};

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/clinics', label: 'Clinics' },
  { href: '/about', label: 'About' },
  { href: '/future', label: 'Vision' },
  { href: '/contact', label: 'Contact' },
];

export default function Layout({ children, title = 'CIVICA Health' }: LayoutProps) {
  const { pathname } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content="CIVICA Health — Modern software for free clinics." />
      </Head>

      <div className="flex flex-col min-h-screen bg-white text-neutral-dark">
        {/* Navigation */}
        <header className="bg-white/95 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
          <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
            <Link href="/" className="flex items-center">
              <Image
                src="/logo.png"
                alt="CIVICA Health"
                width={140}
                height={48}
                className="h-10 w-auto object-contain"
                priority
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    pathname === href
                      ? 'text-primary bg-primary-light'
                      : 'text-gray-600 hover:text-primary hover:bg-gray-50'
                  }`}
                >
                  {label}
                </Link>
              ))}
              <Link
                href="/join"
                className="ml-4 bg-accent text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-accent-hover transition-colors shadow-sm"
              >
                Join Pilot
              </Link>
            </nav>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 text-gray-600 hover:text-primary"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Nav */}
          {menuOpen && (
            <div className="md:hidden border-t border-gray-100 bg-white px-6 py-4 space-y-1">
              {NAV_LINKS.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium ${
                    pathname === href
                      ? 'text-primary bg-primary-light'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {label}
                </Link>
              ))}
              <Link
                href="/join"
                className="block text-center bg-accent text-white px-5 py-3 rounded-lg text-sm font-semibold hover:bg-accent-hover mt-2"
              >
                Join Pilot
              </Link>
            </div>
          )}
        </header>

        {/* Main Content */}
        <main className="flex-grow">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-400">
          <div className="max-w-7xl mx-auto px-6 py-16">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
              {/* Brand */}
              <div className="md:col-span-1">
                <div className="mb-4">
                  <Image
                    src="/logo.png"
                    alt="CIVICA Health"
                    width={120}
                    height={40}
                    className="h-9 w-auto object-contain brightness-0 invert"
                  />
                </div>
                <p className="text-sm leading-relaxed">
                  Modern, purpose-built software empowering America&apos;s free clinics to deliver better care.
                </p>
              </div>

              {/* Product */}
              <div>
                <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Product</h4>
                <ul className="space-y-3 text-sm">
                  <li><Link href="/#features" className="hover:text-white transition-colors">Features</Link></li>
                  <li><Link href="/#roadmap" className="hover:text-white transition-colors">Roadmap</Link></li>
                  <li><Link href="/future" className="hover:text-white transition-colors">Vision</Link></li>
                </ul>
              </div>

              {/* Company */}
              <div>
                <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Company</h4>
                <ul className="space-y-3 text-sm">
                  <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
                  <li><Link href="/clinics" className="hover:text-white transition-colors">Clinics</Link></li>
                  <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                  <li><Link href="/join" className="hover:text-white transition-colors">Join Pilot</Link></li>
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Connect</h4>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center gap-2">
                    <Mail size={14} />
                    <a href="mailto:rktownsley@ucdavis.edu" className="hover:text-white transition-colors">
                      rktownsley@ucdavis.edu
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Mail size={14} />
                    <a href="mailto:pagkratis@gmail.com" className="hover:text-white transition-colors">
                      pagkratis@gmail.com
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="text-sm">&copy; {new Date().getFullYear()} CIVICA Health. All rights reserved.</p>
              <p className="text-xs text-gray-500">Built with care for those who care.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
