import * as NodeFS from "node:fs";
import * as NodeOS from "node:os";
import * as NodePath from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { AccessKeyAuthError, AccessKeyService } from "../src/auth/accessKey.ts";
import { ReinsStore } from "../src/store.ts";

describe("AccessKeyService", () => {
  const dirs: string[] = [];

  afterEach(() => {
    for (const d of dirs.splice(0)) {
      NodeFS.rmSync(d, { recursive: true, force: true });
    }
  });

  function makeService() {
    const dir = NodeFS.mkdtempSync(NodePath.join(NodeOS.tmpdir(), "t3-reins-ak-"));
    dirs.push(dir);
    const store = new ReinsStore(NodePath.join(dir, "state.sqlite"), dir);
    return { store, service: new AccessKeyService(store), dir };
  }

  it("generates hashed access keys, issues HMAC session cookies, and rate-limits bad keys", () => {
    const { store, service } = makeService();
    try {
      expect(service.isLoginEnabled()).toBe(false);
      const gen = service.configure({ generate: true, enabled: true });
      expect(gen.generatedKey).toMatch(/^t3_ak_[0-9a-f]{48}$/);
      expect(gen.status.enabled).toBe(true);

      const session = service.verifyAndIssueSession(gen.generatedKey!, "198.51.100.1");
      expect(service.verifySessionToken(session.token)).toBe(true);
      expect(service.verifySessionToken(`${session.token}tamper`)).toBe(false);

      for (let i = 0; i < 10; i++) {
        expect(() => service.verifyAndIssueSession("wrong-key", "203.0.113.5")).toThrowError(
          AccessKeyAuthError,
        );
      }
      try {
        service.verifyAndIssueSession(gen.generatedKey!, "203.0.113.5");
        throw new Error("Expected rate limit error");
      } catch (err) {
        expect(err).toBeInstanceOf(AccessKeyAuthError);
        expect((err as AccessKeyAuthError).statusCode).toBe(429);
      }

      const cleared = service.configure({ clear: true });
      expect(cleared.status.enabled).toBe(false);
      expect(cleared.status.configured).toBe(false);
    } finally {
      store.close();
    }
  });
});
