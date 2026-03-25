"use client";

import { useState, useCallback, useRef, useEffect } from "react";

const TEMPLATES = [
  { id: "gradient", label: "Gradient", desc: "Bold gradient backdrop" },
  { id: "minimal", label: "Minimal", desc: "Clean & centered" },
  { id: "blog", label: "Blog", desc: "Article card style" },
  { id: "product", label: "Product", desc: "Launch announcement" },
  { id: "dark", label: "Dark", desc: "Moody & atmospheric" },
];

const ACCENTS = [
  { hex: "6366f1", label: "Indigo" },
  { hex: "ec4899", label: "Pink" },
  { hex: "10b981", label: "Emerald" },
  { hex: "f59e0b", label: "Amber" },
  { hex: "ef4444", label: "Red" },
  { hex: "06b6d4", label: "Cyan" },
  { hex: "8b5cf6", label: "Violet" },
  { hex: "f97316", label: "Orange" },
];

function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

export default function Home() {
  const [title, setTitle] = useState("Ship Better Products");
  const [subtitle, setSubtitle] = useState(
    "Beautiful OG images for every page. No design skills needed."
  );
  const [template, setTemplate] = useState("gradient");
  const [theme, setTheme] = useState("dark");
  const [accent, setAccent] = useState("6366f1");
  const [fontSize, setFontSize] = useState("lg");
  const [copied, setCopied] = useState(false);

  const dTitle = useDebounce(title, 300);
  const dSubtitle = useDebounce(subtitle, 300);

  const buildUrl = useCallback(
    (base?: string) => {
      const origin = base || (typeof window !== "undefined" ? window.location.origin : "");
      const params = new URLSearchParams();
      if (dTitle) params.set("title", dTitle);
      if (dSubtitle) params.set("subtitle", dSubtitle);
      params.set("template", template);
      params.set("theme", theme);
      params.set("accent", accent);
      params.set("fontSize", fontSize);
      return `${origin}/api/og?${params.toString()}`;
    },
    [dTitle, dSubtitle, template, theme, accent, fontSize]
  );

  const imgUrl = buildUrl();

  const handleCopy = () => {
    navigator.clipboard.writeText(imgUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Nav */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black text-white tracking-tight">
              Snap<span className="text-indigo-400">OG</span>
            </span>
          </div>
          <div className="flex items-center gap-6 text-sm text-white/50">
            <a href="#playground" className="hover:text-white transition">Playground</a>
            <a href="#templates" className="hover:text-white transition">Templates</a>
            <a href="#pricing" className="hover:text-white transition">Pricing</a>
            <a href="/docs" className="hover:text-white transition">Docs</a>
            <a
              href="#playground"
              className="rounded-full bg-indigo-500 px-4 py-2 text-white font-medium hover:bg-indigo-400 transition"
            >
              Try Free
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-6xl px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-sm text-indigo-300 mb-8 opacity-0 animate-fade-in-up">
            <span>✨</span> Free tier — 1,000 images/month
          </div>
          <h1 className="text-5xl sm:text-7xl font-black text-white leading-[1.05] tracking-tight opacity-0 animate-fade-in-up animate-delay-100">
            Beautiful OG Images.
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient">
              Zero Design Work.
            </span>
          </h1>
          <p className="mt-6 text-lg text-white/50 max-w-2xl mx-auto leading-relaxed opacity-0 animate-fade-in-up animate-delay-200">
            Generate stunning social media preview images with a single URL.
            Five beautiful templates, infinite customization, instant CDN delivery.
            Just add your text.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4 opacity-0 animate-fade-in-up animate-delay-300">
            <a
              href="#playground"
              className="rounded-full bg-indigo-500 px-8 py-3 text-white font-semibold hover:bg-indigo-400 transition shadow-lg shadow-indigo-500/25"
            >
              Try the Playground →
            </a>
            <a
              href="/docs"
              className="rounded-full border border-white/10 px-8 py-3 text-white/70 font-medium hover:border-white/20 hover:text-white transition"
            >
              Read Docs
            </a>
          </div>
        </div>
      </section>

      {/* Playground */}
      <section id="playground" className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white">Live Playground</h2>
            <p className="mt-2 text-white/40">Customize and see your image update in real time</p>
          </div>

          <div className="grid lg:grid-cols-[400px,1fr] gap-8">
            {/* Controls */}
            <div className="space-y-6 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <div>
                <label className="block text-sm font-medium text-white/60 mb-2">Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                  placeholder="Your headline..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white/60 mb-2">Subtitle</label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                  placeholder="Supporting text..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white/60 mb-2">Template</label>
                <div className="grid grid-cols-2 gap-2">
                  {TEMPLATES.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTemplate(t.id)}
                      className={`rounded-lg border px-3 py-2 text-left text-sm transition ${
                        template === t.id
                          ? "border-indigo-500 bg-indigo-500/10 text-white"
                          : "border-white/10 text-white/50 hover:border-white/20"
                      }`}
                    >
                      <div className="font-medium">{t.label}</div>
                      <div className="text-xs opacity-60">{t.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-white/60 mb-2">Accent Color</label>
                <div className="flex flex-wrap gap-2">
                  {ACCENTS.map((a) => (
                    <button
                      key={a.hex}
                      onClick={() => setAccent(a.hex)}
                      className={`h-8 w-8 rounded-full border-2 transition ${
                        accent === a.hex ? "border-white scale-110" : "border-transparent"
                      }`}
                      style={{ background: `#${a.hex}` }}
                      title={a.label}
                    />
                  ))}
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-white/60 mb-2">Theme</label>
                  <select
                    value={theme}
                    onChange={(e) => setTheme(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                  >
                    <option value="dark">Dark</option>
                    <option value="light">Light</option>
                  </select>
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-white/60 mb-2">Font Size</label>
                  <select
                    value={fontSize}
                    onChange={(e) => setFontSize(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                  >
                    <option value="sm">Small</option>
                    <option value="md">Medium</option>
                    <option value="lg">Large</option>
                    <option value="xl">Extra Large</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Preview */}
            <div className="space-y-4">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imgUrl}
                  alt="OG Preview"
                  className="w-full aspect-[1200/630]"
                  key={imgUrl}
                />
              </div>
              <div className="flex items-center gap-2">
                <code className="flex-1 overflow-x-auto rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-white/50 font-mono">
                  {imgUrl}
                </code>
                <button
                  onClick={handleCopy}
                  className="shrink-0 rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white/60 hover:text-white transition"
                >
                  {copied ? "✓ Copied" : "Copy URL"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Templates Gallery */}
      <section id="templates" className="py-20 border-t border-white/5">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white">Five Beautiful Templates</h2>
            <p className="mt-2 text-white/40">Each one designed for a different use case</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEMPLATES.map((t) => (
              <div key={t.id} className="group">
                <div className="overflow-hidden rounded-xl border border-white/10 transition group-hover:border-white/20">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/api/og?title=${encodeURIComponent("Hello World")}&subtitle=${encodeURIComponent("A beautiful OG image")}&template=${t.id}&accent=6366f1`}
                    alt={t.label}
                    className="w-full aspect-[1200/630]"
                  />
                </div>
                <div className="mt-3">
                  <h3 className="font-semibold text-white">{t.label}</h3>
                  <p className="text-sm text-white/40">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Code Examples */}
      <section className="py-20 border-t border-white/5">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white">Add to Any Site in Seconds</h2>
            <p className="mt-2 text-white/40">One meta tag. That&apos;s it.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6">
              <h3 className="text-sm font-semibold text-indigo-400 mb-3">HTML</h3>
              <pre className="text-sm text-white/60 overflow-x-auto">
                <code>{`<meta property="og:image"
  content="https://snapog.vercel.app/api/og
    ?title=My+Page+Title
    &template=gradient
    &accent=6366f1" />`}</code>
              </pre>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6">
              <h3 className="text-sm font-semibold text-indigo-400 mb-3">Next.js</h3>
              <pre className="text-sm text-white/60 overflow-x-auto">
                <code>{`export const metadata = {
  openGraph: {
    images: [{
      url: \`https://snapog.vercel.app/api/og
        ?title=\${encodeURIComponent(title)}
        &template=product\`,
      width: 1200,
      height: 630,
    }],
  },
};`}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 border-t border-white/5">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white">Simple Pricing</h2>
            <p className="mt-2 text-white/40">Start free. Scale when you need to.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {/* Free */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8">
              <h3 className="text-lg font-bold text-white">Free</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-black text-white">$0</span>
                <span className="text-white/40">/month</span>
              </div>
              <ul className="mt-6 space-y-3 text-sm text-white/50">
                <li>✓ 1,000 images/month</li>
                <li>✓ All 5 templates</li>
                <li>✓ CDN-cached globally</li>
                <li className="text-white/30">— SnapOG watermark</li>
              </ul>
              <a href="#playground" className="mt-8 block rounded-full border border-white/10 py-2.5 text-center text-sm font-medium text-white/60 hover:border-white/20 hover:text-white transition">
                Get Started
              </a>
            </div>
            {/* Pro */}
            <div className="rounded-2xl border border-indigo-500/30 bg-indigo-500/5 p-8 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-500 px-3 py-1 text-xs font-semibold text-white">
                Popular
              </div>
              <h3 className="text-lg font-bold text-white">Pro</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-black text-white">$9</span>
                <span className="text-white/40">/month</span>
              </div>
              <ul className="mt-6 space-y-3 text-sm text-white/50">
                <li>✓ 50,000 images/month</li>
                <li>✓ No watermark</li>
                <li>✓ Custom fonts</li>
                <li>✓ Priority CDN</li>
                <li>✓ API key access</li>
              </ul>
              <a href="#playground" className="mt-8 block rounded-full bg-indigo-500 py-2.5 text-center text-sm font-semibold text-white hover:bg-indigo-400 transition shadow-lg shadow-indigo-500/25">
                Start Free Trial
              </a>
            </div>
            {/* Business */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8">
              <h3 className="text-lg font-bold text-white">Business</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-black text-white">$29</span>
                <span className="text-white/40">/month</span>
              </div>
              <ul className="mt-6 space-y-3 text-sm text-white/50">
                <li>✓ Unlimited images</li>
                <li>✓ Custom templates</li>
                <li>✓ Analytics dashboard</li>
                <li>✓ Webhook notifications</li>
                <li>✓ Priority support + SLA</li>
              </ul>
              <a href="#playground" className="mt-8 block rounded-full border border-white/10 py-2.5 text-center text-sm font-medium text-white/60 hover:border-white/20 hover:text-white transition">
                Contact Sales
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12">
        <div className="mx-auto max-w-6xl px-6 flex items-center justify-between text-sm text-white/30">
          <span>© 2026 SnapOG. Built by <a href="https://github.com/enoob15" className="text-white/50 hover:text-white transition">enoob15</a></span>
          <div className="flex gap-6">
            <a href="/docs" className="hover:text-white/60 transition">Docs</a>
            <a href="https://github.com/enoob15/snapog" className="hover:text-white/60 transition">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
