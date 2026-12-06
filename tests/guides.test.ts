import { describe, expect, it } from "vitest";
import {
  buildCloudflareAiPrompt,
  buildFeishuAiPrompt,
  buildSetupGuides,
  buildSuggestedHostname,
  buildSuggestedTunnelName,
  deriveDeviceSlug,
  FEISHU_PERMISSIONS_JSON,
  FEISHU_REQUIRED_SCOPES,
} from "../src/guides/setupGuides.ts";

describe("setupGuides & AI prompt generators", () => {
  it("exports valid Feishu batch permissions JSON with all required IM & doc scopes", () => {
    const parsed = JSON.parse(FEISHU_PERMISSIONS_JSON) as {
      scopes: { tenant: string[]; user: string[] };
    };
    expect(parsed.scopes.tenant).toEqual([...FEISHU_REQUIRED_SCOPES]);
    expect(parsed.scopes.tenant).toContain("im:message.receive_v1".replace(".receive_v1", ""));
    expect(parsed.scopes.tenant).toContain("im:message:send_as_bot");
    expect(parsed.scopes.tenant).toContain("docx:document");
    expect(parsed.scopes.tenant).toContain("sheets:spreadsheet");
  });

  it("interpolates proxy port, device slug, and custom hostname into Cloudflare AI prompts", () => {
    expect(deriveDeviceSlug("alicedeMacBook-Air.local")).toBe("macbook-air");
    expect(deriveDeviceSlug("Johns-MacBook-Pro.local")).toBe("macbook-pro");
    expect(deriveDeviceSlug("win-gw")).toBe("win-gw");
    expect(buildSuggestedHostname("macbook-air")).toBe("t3-macbook-air.your-domain.com");
    expect(buildSuggestedTunnelName("macbook-air")).toBe("t3-reins-macbook-air");

    const namedPrompt = buildCloudflareAiPrompt({
      proxyPort: 19999,
      hostname: "t3-macbook-air.acme.dev",
      deviceSlug: "macbook-air",
      mode: "named",
    });
    expect(namedPrompt).toContain("http://127.0.0.1:19999");
    expect(namedPrompt).toContain("t3-macbook-air.acme.dev");
    expect(namedPrompt).toContain(
      "cloudflared tunnel route dns t3-reins-macbook-air t3-macbook-air.acme.dev",
    );

    const quickPrompt = buildCloudflareAiPrompt({ proxyPort: 19999, mode: "quick" });
    expect(quickPrompt).toContain("--url http://127.0.0.1:19999");
  });

  it("builds complete setup guides payload including Feishu event keys and AI prompts in zh and en", () => {
    const guides = buildSetupGuides({ proxyPort: 18789, hostname: "t3.demo.dev" });
    expect(guides.cloudflare.modes.length).toBeGreaterThanOrEqual(4);
    expect(guides.feishu.steps.length).toBe(4);
    expect(guides.feishu.eventKeys.map((e) => e.key)).toEqual([
      "im.message.receive_v1",
      "card.action.trigger",
    ]);
    expect(buildFeishuAiPrompt({ proxyPort: 18789 })).toContain("im.message.receive_v1");

    const enGuides = buildSetupGuides({ proxyPort: 18789, hostname: "t3.demo.dev", lang: "en" });
    expect(enGuides.cloudflare.modes.length).toBe(4);
    expect(enGuides.feishu.steps.length).toBe(4);
    expect(enGuides.cloudflare.defaultAiPrompt).toContain("t3.demo.dev");
    expect(enGuides.feishu.defaultAiPrompt).toContain("im.message.receive_v1");
  });
});
