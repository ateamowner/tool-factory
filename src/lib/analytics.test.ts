import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { GA_MEASUREMENT_ID, gtagInitScript } from "./analytics.ts";

describe("GA4 config", () => {
  it("uses one GA4 measurement ID", () => {
    assert.match(GA_MEASUREMENT_ID, /^G-[A-Z0-9]{6,}$/);
  });
  it("configures gtag with that ID", () => {
    assert.ok(gtagInitScript().includes(`gtag('config', '${GA_MEASUREMENT_ID}')`));
  });
});
