import { beforeEach, describe, expect, it, vi } from "vitest";

async function setup(country: string, gpc = false) {
  vi.resetModules();
  localStorage.clear();
  delete window.fbq;
  delete window._fbq;
  document.head.querySelectorAll("#chef-marina-meta-pixel").forEach((s) => s.remove());
  Object.defineProperty(navigator, "globalPrivacyControl", { value: gpc, configurable: true });
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, text: async () => `h=${location.hostname}\nloc=${country}\n` }));
  const consent = await import("../lib/consent");
  const pixel = await import("../lib/meta-pixel");
  return { consent, pixel };
}

describe("Meta Pixel permission", () => {
  beforeEach(() => { vi.unstubAllGlobals(); });
  it("loads the owner's pixel once in Brazil", async () => {
    const { pixel } = await setup("BR");
    const stop = pixel.startMetaPixel();
    await vi.waitFor(() => expect(window.fbq?.queue).toContainEqual(["track", "PageView"]));
    expect(window.fbq?.queue).toContainEqual(["init", "1014925584460629", {}, { agent: "lovable" }]);
    stop();
    const stop2 = pixel.startMetaPixel();
    await Promise.resolve();
    expect(window.fbq?.queue.filter((call) => call[0] === "track")).toHaveLength(1);
    expect(document.head.querySelectorAll("#chef-marina-meta-pixel")).toHaveLength(1);
    stop2();
  });
  it("blocks in consent regions until advertising acceptance and revokes on refusal", async () => {
    const { consent, pixel } = await setup("FR");
    expect(await consent.canTrack("advertising")).toBe(false);
    consent.saveChoices({ analytics: "granted", advertising: "denied" });
    const stop = pixel.startMetaPixel();
    await Promise.resolve();
    expect(window.fbq).toBeUndefined();
    consent.saveChoices({ advertising: "granted" });
    await vi.waitFor(() => expect(window.fbq?.queue).toContainEqual(["track", "PageView"]));
    consent.saveChoices({ advertising: "denied" });
    await vi.waitFor(() => expect(window.fbq?.queue.at(-1)).toEqual(["consent", "revoke"]));
    stop();
  });
  it("blocks unknown location and global privacy control", async () => {
    const { consent } = await setup("XX");
    expect(await consent.canTrack("advertising")).toBe(false);
    const next = await setup("BR", true);
    next.consent.saveChoices({ advertising: "granted" });
    expect(await next.consent.canTrack("advertising")).toBe(false);
    expect(await next.consent.needsAnswer(["advertising"])).toBe(false);
  });
});
