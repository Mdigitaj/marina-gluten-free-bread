import { canTrack, onConsentChange } from "./consent";

export const META_PIXEL_ID = "1014925584460629";

type Pixel = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  push: Pixel;
  queue: unknown[][];
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: Pixel;
    _fbq?: Pixel;
  }
}

let initialized = false;
let pageViewed = false;

function initializePixel(): Pixel {
  if (!window.fbq) {
    const pixel: Pixel = Object.assign(
      (...args: unknown[]) => {
        if (pixel.callMethod) pixel.callMethod.apply(pixel, args);
        else pixel.queue.push(args);
      },
      { queue: [] as unknown[][], loaded: true, version: "2.0" },
    ) as Pixel;
    pixel.push = pixel;
    window.fbq = pixel;
    window._fbq = pixel;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    script.id = "chef-marina-meta-pixel";
    document.head.appendChild(script);
  }
  if (!initialized) {
    window.fbq("init", META_PIXEL_ID, {}, { agent: "lovable" });
    window.fbq("set", "autoConfig", false, META_PIXEL_ID);
    initialized = true;
  }
  return window.fbq;
}

/** Only the public offer is measured; privacy pages never send a PageView. */
export function startMetaPixel(): () => void {
  let active = true;
  let revision = 0;
  const sync = async () => {
    const current = ++revision;
    const allowed = await canTrack("advertising");
    if (!active || current !== revision) return;
    if (!allowed) {
      window.fbq?.("consent", "revoke");
      return;
    }
    if (window.location.pathname !== "/") return;
    const pixel = initializePixel();
    pixel("consent", "grant");
    if (!pageViewed) {
      pageViewed = true;
      pixel("track", "PageView");
    }
  };
  const unsubscribe = onConsentChange(() => { void sync(); });
  void sync();
  return () => { active = false; ++revision; unsubscribe(); };
}