import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-slate-900 to-slate-950 text-slate-200">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-20">
        <div className="absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-indigo-500 blur-3xl"></div>
        <div className="absolute -bottom-20 right-0 h-72 w-72 rounded-full bg-fuchsia-500 blur-3xl"></div>
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center justify-between gap-4 border-b border-white/10 py-10 md:flex-row">
          <h3 className="text-center text-2xl font-semibold md:text-left">Get product updates and tips</h3>
          <form className="flex w-full max-w-lg gap-3 md:justify-end">
            <input type="email" required placeholder="you@example.com" className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/60 outline-none ring-2 ring-transparent transition focus:bg-white/10 focus:ring-indigo-500" />
            <button className="rounded-xl bg-indigo-500 px-5 py-3 text-sm font-medium text-white transition hover:bg-indigo-400">Subscribe</button>
          </form>
        </div>

        <div className="grid grid-cols-2 gap-10 py-12 md:grid-cols-4 lg:grid-cols-6">
          <div className="col-span-2">
            <Link href="/" className="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-white">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white text-slate-900">∞</span>
              MyBrand
            </Link>
            <p className="mt-4 max-w-sm text-sm text-slate-300">Design-driven tools for modern commerce. Build, launch, and grow your business with ease.</p>
            <div className="mt-6 flex items-center gap-3">
              <a aria-label="Twitter" href="#" className="rounded-lg bg-white/10 p-2 text-white transition hover:bg-white/20">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.6 7.2c.01.17.01.34.01.51 0 5.2-3.96 11.19-11.19 11.19-2.22 0-4.28-.65-6.01-1.78.31.04.62.06.94.06 1.84 0 3.53-.63 4.88-1.69a3.95 3.95 0 01-3.68-2.73c.24.04.49.06.74.06.36 0 .71-.05 1.04-.14A3.94 3.94 0 013 8.79v-.05c.53.29 1.15.47 1.8.5A3.93 3.93 0 013.8 6.1c0-.73.2-1.41.56-2 2.06 2.54 5.14 4.2 8.61 4.37a3.94 3.94 0 016.71-3.59 7.9 7.9 0 002.5-.95 3.95 3.95 0 01-1.73 2.18 7.89 7.89 0 002.26-.62 8.46 8.46 0 01-1.11 1.13z"/></svg>
              </a>
              <a aria-label="Instagram" href="#" className="rounded-lg bg-white/10 p-2 text-white transition hover:bg-white/20">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6.01 4.9.07 1.2.06 1.9.25 2.35.41.59.23 1.01.5 1.45.94.44.44.71.86.94 1.45.16.45.35 1.15.41 2.35.06 1.31.07 1.69.07 4.9s-.01 3.6-.07 4.9c-.06 1.2-.25 1.9-.41 2.35a3.77 3.77 0 01-.94 1.45 3.77 3.77 0 01-1.45.94c-.45.16-1.15.35-2.35.41-1.31.06-1.69.07-4.9.07s-3.6-.01-4.9-.07c-1.2-.06-1.9-.25-2.35-.41a3.77 3.77 0 01-1.45-.94 3.77 3.77 0 01-.94-1.45c-.16-.45-.35-1.15-.41-2.35C2.21 15.6 2.2 15.2 2.2 12s.01-3.6.07-4.9c.06-1.2.25-1.9.41-2.35.23-.59.5-1.01.94-1.45.44-.44.86-.71 1.45-.94.45-.16 1.15-.35 2.35-.41C8.4 2.21 8.8 2.2 12 2.2zm0 1.8c-3.15 0-3.52.01-4.76.07-1.02.05-1.58.22-1.95.36-.49.19-.83.42-1.2.79-.37.37-.6.71-.79 1.2-.14.37-.31.93-.36 1.95-.06 1.24-.07 1.61-.07 4.76s.01 3.52.07 4.76c.05 1.02.22 1.58.36 1.95.19.49.42.83.79 1.2.37.37.71.6 1.2.79.37.14.93.31 1.95.36 1.24.06 1.61.07 4.76.07s3.52-.01 4.76-.07c1.02-.05 1.58-.22 1.95-.36.49-.19.83-.42 1.2-.79.37-.37.6-.71.79-1.2.14-.37.31-.93.36-1.95.06-1.24.07-1.61.07-4.76s-.01-3.52-.07-4.76c-.05-1.02-.22-1.58-.36-1.95a3.01 3.01 0 00-.79-1.2 3.01 3.01 0 00-1.2-.79c-.37-.14-.93-.31-1.95-.36-1.24-.06-1.61-.07-4.76-.07zm0 3.6a4.2 4.2 0 110 8.4 4.2 4.2 0 010-8.4zm5.25-1.51a1.05 1.05 0 110 2.1 1.05 1.05 0 010-2.1z"/></svg>
              </a>
              <a aria-label="LinkedIn" href="#" className="rounded-lg bg-white/10 p-2 text-white transition hover:bg-white/20">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.45 20.45h-3.56v-5.62c0-1.34-.02-3.06-1.86-3.06-1.86 0-2.14 1.45-2.14 2.95v5.73H9.33V9.5h3.41v1.5h.05c.47-.88 1.61-1.81 3.31-1.81 3.54 0 4.19 2.33 4.19 5.36v5.9zM5.34 8h-.02C4.13 8 3.3 7.15 3.3 6.08c0-1.1.85-1.92 2.08-1.92 1.23 0 2.06.83 2.09 1.92 0 1.07-.85 1.92-2.13 1.92zM3.61 20.45h3.56V9.5H3.61v10.95zM22.23 0H1.77C.79 0 0 .78 0 1.74v20.52C0 23.22.79 24 1.77 24h20.46c.98 0 1.77-.78 1.77-1.74V1.74C24 .78 23.21 0 22.23 0z"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wider text-white">Product</h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li><Link href="/features" className="text-slate-300 hover:text-white">Features</Link></li>
              <li><Link href="/pricing" className="text-slate-300 hover:text-white">Pricing</Link></li>
              <li><Link href="/integrations" className="text-slate-300 hover:text-white">Integrations</Link></li>
              <li><Link href="/changelog" className="text-slate-300 hover:text-white">Changelog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wider text-white">Company</h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li><Link href="/about" className="text-slate-300 hover:text-white">About</Link></li>
              <li><Link href="/careers" className="text-slate-300 hover:text-white">Careers</Link></li>
              <li><Link href="/blog" className="text-slate-300 hover:text-white">Blog</Link></li>
              <li><Link href="/contact" className="text-slate-300 hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wider text-white">Resources</h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li><Link href="/docs" className="text-slate-300 hover:text-white">Docs</Link></li>
              <li><Link href="/guides" className="text-slate-300 hover:text-white">Guides</Link></li>
              <li><Link href="/community" className="text-slate-300 hover:text-white">Community</Link></li>
              <li><Link href="/status" className="text-slate-300 hover:text-white">Status</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wider text-white">Legal</h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li><Link href="/privacy" className="text-slate-300 hover:text-white">Privacy</Link></li>
              <li><Link href="/terms" className="text-slate-300 hover:text-white">Terms</Link></li>
              <li><Link href="/cookies" className="text-slate-300 hover:text-white">Cookies</Link></li>
              <li><Link href="/licenses" className="text-slate-300 hover:text-white">Licenses</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 md:flex-row">
          <p className="text-xs text-slate-400">© {new Date().getFullYear()} MyBrand. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-xs text-slate-400 hover:text-white">Privacy</Link>
            <Link href="/terms" className="text-xs text-slate-400 hover:text-white">Terms</Link>
            <Link href="/sitemap" className="text-xs text-slate-400 hover:text-white">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
