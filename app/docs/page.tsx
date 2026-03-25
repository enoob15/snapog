import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SnapOG Docs — API Reference",
  description: "Full API documentation for SnapOG dynamic OG image generation.",
};

const params = [
  { name: "title", type: "string", required: true, default: "—", desc: "Main heading text" },
  { name: "subtitle", type: "string", required: false, default: "—", desc: "Secondary text below the title" },
  { name: "template", type: "string", required: false, default: "gradient", desc: "Template style: gradient, minimal, blog, product, dark" },
  { name: "theme", type: "string", required: false, default: "dark", desc: "Color theme: dark or light (affects minimal template)" },
  { name: "accent", type: "hex string", required: false, default: "6366f1", desc: "Accent color without #. Example: ec4899 for pink" },
  { name: "fontSize", type: "string", required: false, default: "lg", desc: "Text size: sm (48px), md (56px), lg (64px), xl (80px)" },
  { name: "logo", type: "URL", required: false, default: "—", desc: "URL to a logo image (coming soon)" },
];

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <nav className="border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <a href="/" className="text-2xl font-black text-white tracking-tight">
            Snap<span className="text-indigo-400">OG</span>
          </a>
          <a href="/" className="text-sm text-white/50 hover:text-white transition">
            ← Back
          </a>
        </div>
      </nav>

      <main className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="text-4xl font-black text-white mb-4">API Reference</h1>
        <p className="text-white/50 text-lg mb-12">
          Generate OG images by making a GET request with URL parameters.
        </p>

        {/* Base URL */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-white mb-4">Base URL</h2>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
            <code className="text-indigo-400 text-sm">
              GET https://snapog.vercel.app/api/og
            </code>
          </div>
        </section>

        {/* Parameters */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-white mb-4">Parameters</h2>
          <div className="rounded-xl border border-white/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.02]">
                    <th className="text-left p-4 font-semibold text-white/60">Parameter</th>
                    <th className="text-left p-4 font-semibold text-white/60">Type</th>
                    <th className="text-left p-4 font-semibold text-white/60">Required</th>
                    <th className="text-left p-4 font-semibold text-white/60">Default</th>
                    <th className="text-left p-4 font-semibold text-white/60">Description</th>
                  </tr>
                </thead>
                <tbody>
                  {params.map((p) => (
                    <tr key={p.name} className="border-b border-white/5">
                      <td className="p-4 font-mono text-indigo-400">{p.name}</td>
                      <td className="p-4 text-white/40">{p.type}</td>
                      <td className="p-4">{p.required ? <span className="text-amber-400">Yes</span> : <span className="text-white/30">No</span>}</td>
                      <td className="p-4 font-mono text-white/30">{p.default}</td>
                      <td className="p-4 text-white/50">{p.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Templates */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-white mb-4">Templates</h2>
          <div className="grid gap-4">
            {[
              { id: "gradient", desc: "Bold gradient background flowing from the accent color to darker shades. Radial light overlays for depth. Best for: hero pages, product pages, landing pages." },
              { id: "minimal", desc: "Clean centered layout with thin accent lines top and bottom. Respects light/dark theme. Best for: documentation, corporate pages, portfolios." },
              { id: "blog", desc: "Article card with left accent border, category pill, and reading time indicator. Best for: blog posts, articles, tutorials." },
              { id: "product", desc: "Launch-style with centered glow effect, 'Now Available' badge, and bold typography. Best for: product launches, announcements, changelogs." },
              { id: "dark", desc: "Moody dark background with subtle accent glows and bottom-aligned text. Best for: developer tools, open source projects, technical content." },
            ].map((t) => (
              <div key={t.id} className="rounded-xl border border-white/10 bg-white/[0.02] p-6">
                <h3 className="font-semibold text-white font-mono">{t.id}</h3>
                <p className="mt-1 text-sm text-white/40">{t.desc}</p>
                <div className="mt-3 overflow-hidden rounded-lg border border-white/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/api/og?title=Example+Title&subtitle=Subtitle+text+here&template=${t.id}&accent=6366f1`}
                    alt={`${t.id} template`}
                    className="w-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Examples */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-white mb-4">Examples</h2>
          <div className="space-y-6">
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6">
              <h3 className="font-semibold text-white mb-2">Basic</h3>
              <code className="block text-sm text-white/50 break-all">
                /api/og?title=Hello+World
              </code>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6">
              <h3 className="font-semibold text-white mb-2">Full Parameters</h3>
              <code className="block text-sm text-white/50 break-all">
                /api/og?title=Ship+Faster&subtitle=Build+beautiful+products&template=product&accent=ec4899&fontSize=xl&theme=dark
              </code>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6">
              <h3 className="font-semibold text-white mb-2">HTML Meta Tag</h3>
              <pre className="text-sm text-white/50 overflow-x-auto"><code>{`<meta property="og:image" 
  content="https://snapog.vercel.app/api/og?title=My+Page&template=gradient" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />`}</code></pre>
            </div>
          </div>
        </section>

        {/* Response */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-white mb-4">Response</h2>
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6 space-y-3 text-sm text-white/50">
            <p><strong className="text-white/70">Content-Type:</strong> image/png</p>
            <p><strong className="text-white/70">Size:</strong> 1200 × 630 pixels</p>
            <p><strong className="text-white/70">Caching:</strong> CDN-cached for 1 year (s-maxage=31536000), stale-while-revalidate for 24 hours</p>
            <p><strong className="text-white/70">CORS:</strong> Allowed from any origin</p>
            <p><strong className="text-white/70">Errors:</strong> Returns a styled error image (never a 500 page)</p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-8">
        <div className="mx-auto max-w-4xl px-6 text-sm text-white/30">
          © 2026 SnapOG
        </div>
      </footer>
    </div>
  );
}
