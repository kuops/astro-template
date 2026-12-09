import { fileURLToPath } from "node:url";
import { renderToString } from "katex";
import { defineMdastPlugin } from "satteri";

/**
 * 数学公式：把 `$$ ... $$` 解析出的 math / inlineMath 节点用 KaTeX 排成 HTML。
 * 排版在构建时完成，页面不带 KaTeX 的脚本，样式表和字体在 Layout.astro 里引入。
 * 这两种节点要 astro.config.ts 的 features.math 打开才会出现。
 *
 * 公式写错不会中断构建：页面上显示红色的源码，鼠标停上去是错误说明，
 * 构建和开发时的终端里打一条警告，带文件路径和公式。
 * 开头的 `$$` 后面写着 `expect-error` 的公式是故意写错的，不警告。
 */

const EXPECT_ERROR = /\bexpect-error\b/;

function warn(message: string, fileURL: URL | undefined) {
  const at = fileURL ? `\n    at ${fileURLToPath(fileURL)}` : "";
  console.warn(`[satteri-katex] ${message}${at}`);
}

function render(
  tex: string,
  meta: string | null | undefined,
  display: boolean,
  sourceFormat: string,
  warn: (message: string) => void
) {
  const expected = EXPECT_ERROR.test(meta ?? "");
  let html: string;
  try {
    html = renderToString(tex, { displayMode: display, throwOnError: true });
    if (expected) warn(`公式标了 expect-error，可是它能排出来：${tex}`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (!expected) {
      warn(
        `公式写错了，页面上这一条显示的是源码，不影响构建：\n    ${tex}\n    ${message}`
      );
    }
    // 出错时 KaTeX 只给一个行内的 span。独立公式补上外层，位置才和排对的公式一样。
    html = renderToString(tex, { displayMode: display, throwOnError: false });
    if (display) html = `<span class="katex-display">${html}</span>`;
  }
  // Markdown 里放一个原始 HTML 节点，原样输出。MDX 不接受这种节点，
  // 要把 HTML 交回去解析成元素；公式里的花括号不是 MDX 表达式。
  return sourceFormat === "mdx"
    ? { raw: html, mdxExpressions: false }
    : { type: "html" as const, value: html };
}

export const satteriKatex = defineMdastPlugin({
  name: "satteri-katex",
  math(node, ctx) {
    return render(node.value, node.meta, true, ctx.sourceFormat, message =>
      warn(message, ctx.fileURL)
    );
  },
  inlineMath(node, ctx) {
    return render(node.value, null, false, ctx.sourceFormat, message =>
      warn(message, ctx.fileURL)
    );
  },
});
