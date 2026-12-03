import { instruments } from "~/content/instruments"

const SITE_URL = "https://kbkn3.com"

const pages = [
  { url: "/", changefreq: "weekly", priority: "1.0" },
  { url: "/portfolio", changefreq: "monthly", priority: "0.8" },
  { url: "/instruments", changefreq: "monthly", priority: "0.6" },
  ...instruments.map((instrument) => ({
    url: `/instruments/${instrument.slug}`,
    changefreq: "monthly",
    priority: "0.5",
  })),
]

export function loader() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (page) => `  <url>
    <loc>${SITE_URL}${page.url}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>`

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=86400",
    },
  })
}
