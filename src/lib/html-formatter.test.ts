import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { formatHtml } from "./html-formatter.ts";

describe("formatHtml", () => {
  it("pretty-prints nested block elements and keeps text-only elements on one line", () => {
    const r = formatHtml('<!DOCTYPE html><div class="a"><p>Hello <b>world</b></p><ul><li>One</li><li>Two</li></ul></div>');
    assert.equal(
      r.output,
      '<!DOCTYPE html>\n<div class="a">\n  <p>Hello <b>world</b></p>\n  <ul>\n    <li>One</li>\n    <li>Two</li>\n  </ul>\n</div>',
    );
    assert.equal(r.stats.elements, 6);
    assert.equal(r.stats.attributes, 1);
    assert.equal(r.stats.depth, 3);
  });
  it("supports 4 spaces and tabs", () => {
    assert.equal(formatHtml("<div><section><p>x</p></section></div>", { indent: 4 }).output, "<div>\n    <section>\n        <p>x</p>\n    </section>\n</div>");
    assert.equal(formatHtml("<div><section><p>x</p></section></div>", { indent: "tab" }).output, "<div>\n\t<section>\n\t\t<p>x</p>\n\t</section>\n</div>");
  });
  it("handles void elements without closing tags", () => {
    const r = formatHtml('<div><img src="a.png" alt="x"><br><input type="text"></div>');
    assert.ok(r.output.includes('<img src="a.png" alt="x">'));
    assert.ok(!r.output.includes("</img>"));
    assert.ok(!r.output.includes("</br>"));
  });
  it("leaves script, style and pre content untouched", () => {
    const r = formatHtml("<div><pre>  a\n   b</pre><script>var x = '<b>';</script></div>");
    assert.ok(r.output.includes("<pre>  a\n   b</pre>"));
    assert.ok(r.output.includes("var x = '<b>';"));
  });
  it("minifies, dropping comments and whitespace between tags", () => {
    const r = formatHtml("<div>\n  <!-- note -->\n  <p> Hi   there </p>\n</div>", { minify: true });
    assert.equal(r.output, "<div><p> Hi there </p></div>");
  });
  it("tolerates unclosed and stray closing tags", () => {
    const r = formatHtml("<ul><li>One<li>Two</ul></p>");
    assert.ok(r.output.includes("<li>"));
    assert.equal(r.ok, true);
  });
  it("handles empty input", () => {
    assert.equal(formatHtml("").output, "");
  });
});
