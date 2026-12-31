import "server-only";
import { DEFAULT_LINKS, type SiteLinks } from "@/ui/siteLinks";
import { SITES } from "@/ui/sites";

const LINKS_URL = `${SITES.home}/api/links`;
const REFRESH_SECONDS = 300;
const PATIENCE = 3000;

/** There's no database here, so the home page tells us. */
export async function getLinks(): Promise<SiteLinks> {
  try {
    const response = await fetch(LINKS_URL, {
      next: { revalidate: REFRESH_SECONDS },
      signal: AbortSignal.timeout(PATIENCE),
    });
    const links = (await response.json()) as SiteLinks;

    return { ...DEFAULT_LINKS, ...links };
  } catch {
    return DEFAULT_LINKS;
  }
}
