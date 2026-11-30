import { defineHastPlugin, htmlToHast } from "satteri";
import type { Element, Root } from "hast";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const INLINE_CLASS = "inline-svg";
const MAX_BYTES = 512 * 1024;

function resolveSvgPath(
  src: string,
  fileURL: URL | undefined
): string | undefined {
  if (!fileURL || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(src)) return undefined;
  const [raw] = src.split(/[?#]/, 1);
  if (!raw || !/\.svg$/i.test(raw)) return undefined;
  let decoded: string;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    return undefined;
  }
  if (decoded.startsWith("/")) {
    return path.resolve(process.cwd(), "public", decoded.slice(1));
  }
  try {
    return path.resolve(path.dirname(fileURLToPath(fileURL)), decoded);
  } catch {
    return undefined;
  }
}

function loadSvg(file: string): Element | undefined {
  let text: string;
  try {
    text = readFileSync(file, "utf8");
  } catch {
    return undefined;
  }
  if (
    Buffer.byteLength(text) > MAX_BYTES ||
    !/<svg[\s>]/i.test(text.slice(0, 4096))
  ) {
    return undefined;
  }
  const root = htmlToHast(text, {
    fragment: true,
    space: "svg",
  }) as unknown as Root;
  return root.children.find(
    (node): node is Element => node.type === "element" && node.tagName === "svg"
  );
}

function classesOf(properties: { className?: unknown }): string[] {
  const value = properties.className;
  if (Array.isArray(value)) return value.map(String);
  return typeof value === "string" ? value.split(/\s+/).filter(Boolean) : [];
}

export const satteriInlineSvg = defineHastPlugin({
  name: "satteri-inline-svg",
  element: {
    filter: ["img"],
    visit(node, ctx) {
      const properties = (node.properties ?? {}) as Record<string, unknown>;
      const src = properties.src;
      if (typeof src !== "string") return;
      const file = resolveSvgPath(src, ctx.fileURL);
      if (!file) return;
      const svg = loadSvg(file);
      if (!svg) return;

      const replacement = structuredClone(svg);
      const target = { ...(replacement.properties ?? {}) };
      replacement.properties = target;
      target.className = [
        ...new Set([
          ...classesOf(target),
          ...classesOf(properties),
          INLINE_CLASS,
        ]),
      ];

      const alt =
        typeof properties.alt === "string" ? properties.alt.trim() : "";
      const labelled =
        typeof target.role === "string" ||
        target.ariaLabel !== undefined ||
        target.ariaLabelledby !== undefined ||
        (replacement.children ?? []).some(
          child =>
            child.type === "element" &&
            (child.tagName === "title" || child.tagName === "desc")
        );
      if (alt) {
        target.role = "img";
        target.ariaLabel = alt;
        for (const key of Object.keys(target)) {
          if (/^aria-?labelledby$/i.test(key))
            Reflect.deleteProperty(target, key);
        }
      } else if (!labelled) {
        target.ariaHidden = "true";
      }

      for (const key of ["width", "height"] as const) {
        const value = properties[key];
        if (typeof value === "number" || typeof value === "string") {
          target[key] = value;
        }
      }

      ctx.replaceNode(
        node as unknown as Parameters<typeof ctx.replaceNode>[0],
        replacement as never
      );
    },
  },
});
