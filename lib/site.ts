import type { Metadata } from "next"

/**
 * This is the staging copy of the website, so search engines are told to stay away.
 * Set SITE_INDEXABLE=true at build time only where this code serves the public site.
 */
export const siteIsIndexable = process.env.SITE_INDEXABLE === "true"

export const siteRobots: Metadata["robots"] = siteIsIndexable
    ? {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
      }
    : { index: false, follow: false, googleBot: { index: false, follow: false } }
