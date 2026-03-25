# SnapOG 🖼️

**Beautiful OG images. Zero design work.**

Generate stunning social media preview images with a single URL. Five templates, infinite customization, instant CDN delivery.

## Quick Start

Add one meta tag to your HTML:

```html
<meta property="og:image" content="https://snapog.vercel.app/api/og?title=My+Page&template=gradient" />
```

That's it. Beautiful social preview image, instantly generated.

## Templates

| Template | Style |
|----------|-------|
| `gradient` | Bold gradient background with radial overlays |
| `minimal` | Clean centered text with thin accent lines |
| `blog` | Article card with category pill and accent border |
| `product` | Launch announcement with glow effect |
| `dark` | Moody atmosphere with accent-colored text |

## Parameters

| Param | Required | Default | Description |
|-------|----------|---------|-------------|
| `title` | ✅ | — | Main heading |
| `subtitle` | ❌ | — | Secondary text |
| `template` | ❌ | `gradient` | Template style |
| `theme` | ❌ | `dark` | `dark` or `light` |
| `accent` | ❌ | `6366f1` | Hex color (no #) |
| `fontSize` | ❌ | `lg` | `sm` `md` `lg` `xl` |

## Examples

```
# Simple
/api/og?title=Hello+World

# Blog post
/api/og?title=How+to+Ship+Faster&template=blog&accent=10b981

# Product launch
/api/og?title=Introducing+SnapOG&subtitle=Beautiful+OG+images&template=product&accent=ec4899&fontSize=xl
```

## Tech Stack

- Next.js 15 (App Router, Edge Runtime)
- `next/og` (Vercel's Satori-based image generation)
- Inter font from Google Fonts
- Deployed on Vercel with global CDN caching

## Pricing

- **Free**: 1,000 images/month, all templates
- **Pro ($9/mo)**: 50,000 images/month, no watermark, custom fonts
- **Business ($29/mo)**: Unlimited, custom templates, analytics

## Development

```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/enoob15/snapog)

## License

MIT
