import { MetadataRoute } from 'next'

// Minimal sitemap.xml route for Next.js.
// This file is used by app/sitemap.xml/route.ts entry during build.
// Ensure a default export exists to avoid build-time runtime errors.

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    {
      url: 'https://itmaster-africa.com/',
      lastModified: now
    }
  ]
}

