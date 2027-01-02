// The product's name, written once for the whole site: the page, its title and the install manifest read it here.
export const BRAND_NAME = "PopQueue"

// The site's public address when SITE_URL isn't set for the build.
export const DEFAULT_SITE_URL = "https://popqueue.in"

// The address with no trailing slash, from the configured value or the default.
export function siteUrl(configured: string | undefined): string {
  return (configured?.trim() || DEFAULT_SITE_URL).replace(/\/+$/, "")
}

// Where restaurants write to us.
export const CONTACT_EMAIL = "hello@popqueue.in"

// The launch plan, written once: the beta with restaurants, then the public launch.
export const BETA_START = "1 February 2027"
export const BETA_END = "1 April 2027"
export const PUBLIC_LAUNCH = "1 April 2027"
// Short forms for tight spaces such as the hero line.
export const BETA_RANGE_SHORT = "Beta 1 Feb – 1 Apr 2027"

// What beta restaurants get.
export const BETA_OFFER = "Essentials plan free for 3 months"
export const BETA_OFFER_SHORT = "Essentials free for 3 months"

// A prefilled email for restaurants joining the beta; there is no form backend.
const BETA_SUBJECT = `Join the ${BRAND_NAME} beta`
const BETA_BODY = [
  `Hi ${BRAND_NAME} team,`,
  "",
  "I'd like to join the beta.",
  "",
  "Restaurant name:",
  "City:",
  "Number of outlets:",
  "Phone:",
  "",
  "Thanks",
].join("\n")

export const BETA_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(BETA_SUBJECT)}&body=${encodeURIComponent(BETA_BODY)}`
