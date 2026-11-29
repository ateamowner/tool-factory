export type HtmlIndent = 2 | 4 | "tab";

export type HtmlNode =
  | { type: "element"; name: string; attrs: string; selfClosing: boolean; closed: boolean; children: HtmlNode[] }
  | { type: "text"; value: string }
  | { type: "comment"; value: string }
  | { type: "doctype"; value: string }
  | { type: "raw"; value: string };

export type HtmlResult = {
  ok: true;
  output: string;
  stats: { elements: number; attributes: number; depth: number; bytes: number };
};

const VOID = new Set([
  "area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr",
]);
const RAW_TEXT = new Set(["script", "style", "pre", "textarea"]);
const INLINE = new Set([
  "a", "abbr", "b", "bdi", "bdo", "br", "cite", "code", "data", "dfn", "em", "i", "kbd", "mark", "q", "s",
  "samp", "small", "span", "strong", "sub", "sup", "time", "u", "var", "wbr", "img", "label", "button",
]);

const TAG_RE = /<(\/?)([a-zA-Z][a-zA-Z0-9:-]*)((?:"[^"]*"|'[^']*'|[^>"'])*?)(\/?)>/y;

type Frame = { name: string; node: Extract<HtmlNode, { type: "element" }> };

export function parseHtml(src: string): { nodes: HtmlNode[]; elements: number; attributes: number; depth: number } {
  const root: HtmlNode[] = [];
  const stack: Frame[] = [];
  let elements = 0;
  let attributes = 0;
  let depth = 0;
  const current = () => (stack.length ? stack[stack.length - 1].node.children : root);
  const pushText = (value: string) => {
    if (value) current().push({ type: "text", value });
  };
  let i = 0;
  let textStart = 0;
  while (i < src.length) {
    if (src[i] !== "<") {
      i++;
      continue;
    }
    const flush = () => pushText(src.slice(textStart, i));
    if (src.startsWith("<!--", i)) {
      flush();
      const end = src.indexOf("-->", i + 4);
      const stop = end === -1 ? src.length : end + 3;
      current().push({ type: "comment", value: src.slice(i, stop) });
      i = textStart = stop;
      continue;
    }
    if (src[i + 1] === "!" || src[i + 1] === "?") {
      flush();
      const end = src.indexOf(">", i);
      const stop = end === -1 ? src.length : end + 1;
      current().push({ type: "doctype", value: src.slice(i, stop) });
      i = textStart = stop;
      continue;
    }
    TAG_RE.lastIndex = i;
    const m = TAG_RE.exec(src);
    if (!m) {
      i++;
      continue;
    }
    flush();
    const closing = m[1] === "/";
    const name = m[2].toLowerCase();
    const attrs = m[3].replace(/\s+/g, " ").trimEnd();
    i = textStart = i + m[0].length;
    if (closing) {
      let idx = -1;
      for (let k = stack.length - 1; k >= 0; k--) {
        if (stack[k].name === name) {
          idx = k;
          break;
        }
      }
      if (idx >= 0) {
        stack[idx].node.closed = true;
        stack.length = idx;
      }
      continue;
    }
    const selfClosing = m[4] === "/" || VOID.has(name);
    const node: Extract<HtmlNode, { type: "element" }> = {
      type: "element", name, attrs, selfClosing, closed: selfClosing, children: [],
    };
    elements++;
    attributes += (attrs.match(/(?:^|\s)[^\s=/"'<>]+/g) ?? []).length;
    current().push(node);
    if (selfClosing) {
      depth = Math.max(depth, stack.length + 1);
      continue;
    }
    if (RAW_TEXT.has(name)) {
      const re = new RegExp(`</${name}\\s*>`, "i");
      const rest = src.slice(i);
      const found = re.exec(rest);
      const bodyEnd = found ? i + found.index : src.length;
      const body = src.slice(i, bodyEnd);
      if (body) node.children.push({ type: "raw", value: body });
      node.closed = Boolean(found);
      i = textStart = found ? bodyEnd + found[0].length : src.length;
      depth = Math.max(depth, stack.length + 1);
      continue;
    }
    stack.push({ name, node });
    depth = Math.max(depth, stack.length);
  }
  pushText(src.slice(textStart));
  return { nodes: root, elements, attributes, depth };
}

function indentUnit(indent: HtmlIndent): string {
  return indent === "tab" ? "\t" : " ".repeat(indent);
}

const collapse = (s: string) => s.replace(/\s+/g, " ").trim();

function openTag(n: Extract<HtmlNode, { type: "element" }>): string {
  return `<${n.name}${n.attrs ? " " + n.attrs.trimStart() : ""}${n.selfClosing && !VOID.has(n.name) ? " /" : ""}>`;
}

function closeTag(n: Extract<HtmlNode, { type: "element" }>): string {
  return n.closed && !n.selfClosing ? `</${n.name}>` : "";
}

function isInlineOnly(children: HtmlNode[]): boolean {
  return children.every((c) => {
    if (c.type === "text") return true;
    if (c.type === "element") {
      return INLINE.has(c.name) && !RAW_TEXT.has(c.name) && isInlineOnly(c.children);
    }
    return false;
  });
}

function inlineString(children: HtmlNode[]): string {
  let out = "";
  for (const c of children) {
    if (c.type === "text") out += c.value.replace(/\s+/g, " ");
    else if (c.type === "element") out += openTag(c) + inlineString(c.children) + closeTag(c);
  }
  return out.trim();
}

function serialize(nodes: HtmlNode[], level: number, unit: string, out: string[]): void {
  const pad = unit.repeat(level);
  let i = 0;
  while (i < nodes.length) {
    const n = nodes[i];
    if (n.type === "text") {
      const t = collapse(n.value);
      if (t) out.push(pad + t);
      i++;
      continue;
    }
    if (n.type === "comment" || n.type === "doctype") {
      out.push(pad + n.value.trim());
      i++;
      continue;
    }
    if (n.type === "raw") {
      out.push(pad + n.value);
      i++;
      continue;
    }
    // Run of inline elements/text mixed together stay on one line.
    if (INLINE.has(n.name) && isInlineOnly([n])) {
      let j = i;
      const run: HtmlNode[] = [];
      while (j < nodes.length && isInlineOnly([nodes[j]])) {
        run.push(nodes[j]);
        j++;
      }
      const s = inlineString(run);
      if (s) out.push(pad + s);
      i = j;
      continue;
    }
    const open = openTag(n);
    const close = closeTag(n);
    const kids = n.children;
    if (kids.length === 0) {
      out.push(pad + open + close);
    } else if (kids.length === 1 && kids[0].type === "raw") {
      const body = kids[0].value;
      if (n.name === "pre" || n.name === "textarea") {
        out.push(pad + open + body + close);
      } else {
        out.push(pad + open);
        const lines = body.replace(/^\s*\n|\s+$/g, "").split("\n");
        const strip = Math.min(
          ...lines.filter((l) => l.trim()).map((l) => (l.match(/^[ \t]*/) as RegExpMatchArray)[0].length),
          Infinity,
        );
        for (const l of lines) {
          out.push(l.trim() ? pad + unit + l.slice(Number.isFinite(strip) ? strip : 0).trimEnd() : "");
        }
        if (close) out.push(pad + close);
      }
    } else if (isInlineOnly(kids)) {
      const s = inlineString(kids);
      out.push(pad + open + s + close);
    } else {
      out.push(pad + open);
      serialize(kids, level + 1, unit, out);
      if (close) out.push(pad + close);
    }
    i++;
  }
}

function minifyNodes(nodes: HtmlNode[]): string {
  return nodes
    .map((n) => {
      if (n.type === "comment") return "";
      if (n.type === "doctype" || n.type === "raw") return n.value.trim() === "" ? "" : n.type === "raw" ? n.value : n.value.trim();
      if (n.type === "text") return n.value.trim() ? n.value.replace(/\s+/g, " ") : "";
      return openTag(n) + minifyNodes(n.children) + closeTag(n);
    })
    .join("");
}

export function formatHtml(
  src: string,
  opts: { indent?: HtmlIndent; minify?: boolean } = {},
): HtmlResult {
  const tree = parseHtml(src);
  let output: string;
  if (opts.minify) {
    output = minifyNodes(tree.nodes);
  } else {
    const out: string[] = [];
    serialize(tree.nodes, 0, indentUnit(opts.indent ?? 2), out);
    output = out.join("\n");
  }
  return {
    ok: true,
    output,
    stats: {
      elements: tree.elements,
      attributes: tree.attributes,
      depth: tree.depth,
      bytes: new TextEncoder().encode(output).length,
    },
  };
}
