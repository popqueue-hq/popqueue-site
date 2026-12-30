// The product's name, written once for the whole site: the page, its title and the install manifest read it here.
export const BRAND_NAME = "PopQueue"

// The site's public address when SITE_URL isn't set for the build.
export const DEFAULT_SITE_URL = "https://popqueuehq.com"

// The address with no trailing slash, from the configured value or the default.
export function siteUrl(configured: string | undefined): string {
  return (configured?.trim() || DEFAULT_SITE_URL).replace(/\/+$/, "")
}
