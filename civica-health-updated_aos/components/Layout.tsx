import Link from 'next/link';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { ReactNode } from 'react';

type LayoutProps = {
  children: ReactNode;
  title?: string;
};

export default function Layout({ children, title = 'Civica Health' }: LayoutProps) {
  const { pathname } = useRouter();

  const navLink = (href: string, label: string) => (
    <Link
      href={href}
      className={`px-3 py-2 ${pathname === href ? 'underline font-semibold' : ''}`}
    >
      {label}
    </Link>
  );

  return (
    <>
      <Head>
        <title>{title}</title>
      </Head>

      {/* Wrapper ensures footer sticks at bottom */}
      <div className="flex flex-col min-h-screen bg-gray-50 text-gray-900">

        {/* Header */}
        <header className="bg-sky-700 text-white sticky top-0 z-50 shadow">
          <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
            <Link href="/" className="text-xl font-bold tracking-tight">
              Civica Health
            </Link>
            <nav className="flex flex-wrap gap-x-2 gap-y-1 text-sm font-medium justify-end sm:flex-nowrap">
              {navLink('/', 'Mission')}
              {navLink('/product', 'Product')}
              {navLink('/future', 'Future')}
              {navLink('/founder', 'Founders')}
              {navLink('/contact', 'Contact')}
              <Link
                href="/join"
                className="bg-emerald-500 text-white px-4 py-2 rounded font-semibold hover:bg-emerald-600 transition"
              >
                Join
              </Link>
            </nav>
          </div>
        </header>

        {/* Main grows to fill leftover space */}
        <main className="flex-grow">
          {children}
        </main>

        {/* Footer always at bottom */}
        <footer className="bg-white text-gray-500 text-center py-6 text-sm">
          <p>© {new Date().getFullYear()} Civica Health</p>
        </footer>
      </div>
    </>
  );
}
