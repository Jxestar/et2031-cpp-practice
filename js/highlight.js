// Lightweight zero-dependency C/C++ syntax highlighter
window.CppHighlight = (function () {
  const KEYWORDS = new Set([
    "alignas", "alignof", "auto", "break", "case", "catch", "class", "const",
    "constexpr", "continue", "default", "delete", "do", "else", "enum", "extern",
    "false", "for", "friend", "goto", "if", "inline", "namespace", "new",
    "nullptr", "operator", "override", "private", "protected", "public", "return",
    "sizeof", "static", "struct", "switch", "template", "this", "throw", "true",
    "try", "typedef", "typename", "union", "using", "virtual", "while"
  ]);

  const TYPES = new Set([
    "bool", "char", "double", "float", "int", "long", "short", "signed",
    "size_t", "string", "unsigned", "void", "ostream", "istream", "NULL"
  ]);

  function esc(s) {
    return s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function highlightLine(line) {
    // Handle preprocessor directive line
    if (/^\s*#/.test(line)) {
      const m = line.match(/^(\s*#\s*[a-zA-Z_]\w*)(.*)$/);
      if (m) {
        return `<span class="tok-prep">${esc(m[1])}</span>${highlightSegment(m[2])}`;
      }
    }
    return highlightSegment(line);
  }

  function highlightSegment(text) {
    let out = "";
    let i = 0;
    const n = text.length;

    while (i < n) {
      const ch = text[i];

      // Single-line comment //
      if (ch === "/" && text[i + 1] === "/") {
        out += `<span class="tok-com">${esc(text.slice(i))}</span>`;
        break;
      }

      // Block comment /* ... */
      if (ch === "/" && text[i + 1] === "*") {
        const end = text.indexOf("*/", i + 2);
        const slice = end === -1 ? text.slice(i) : text.slice(i, end + 2);
        out += `<span class="tok-com">${esc(slice)}</span>`;
        i += slice.length;
        continue;
      }

      // String or char literal
      if (ch === '"' || ch === "'") {
        let j = i + 1;
        while (j < n) {
          if (text[j] === "\\") {
            j += 2;
            continue;
          }
          if (text[j] === ch) {
            j++;
            break;
          }
          j++;
        }
        out += `<span class="tok-str">${esc(text.slice(i, j))}</span>`;
        i = j;
        continue;
      }

      // Numbers (hex, bin, dec, float, suffixes)
      if (/[0-9]/.test(ch)) {
        let j = i + 1;
        while (j < n && /[0-9a-fA-FxXbB._uUlLfF]/.test(text[j])) j++;
        out += `<span class="tok-num">${esc(text.slice(i, j))}</span>`;
        i = j;
        continue;
      }

      // Identifiers / keywords / types
      if (/[a-zA-Z_]/.test(ch)) {
        let j = i + 1;
        while (j < n && /[a-zA-Z0-9_]/.test(text[j])) j++;
        const word = text.slice(i, j);
        if (KEYWORDS.has(word)) {
          out += `<span class="tok-kw">${esc(word)}</span>`;
        } else if (TYPES.has(word)) {
          out += `<span class="tok-type">${esc(word)}</span>`;
        } else if (text[j] === "(") {
          out += `<span class="tok-fn">${esc(word)}</span>`;
        } else {
          out += esc(word);
        }
        i = j;
        continue;
      }

      out += esc(ch);
      i++;
    }
    return out;
  }

  function renderCodeBlock(code, langLabel = "C / C++", options = {}) {
    if (!code) return "";
    const hlSet = new Set(Array.isArray(options.highlightLines) ? options.highlightLines : []);
    const stepLabel = options.stepLabel || "";
    const lines = code.split("\n");
    const linesHtml = lines
      .map((ln, idx) => {
        const lineNo = idx + 1;
        const active = hlSet.has(lineNo);
        const badge = active && stepLabel ? `<span class="code-step-badge">◀ ${esc(stepLabel)}</span>` : "";
        return `<div class="code-line${active ? " is-active" : ""}"><span class="code-ln">${lineNo}</span><span class="code-src">${highlightLine(ln) || " "}</span>${badge}</div>`;
      })
      .join("");
    const encoded = encodeURIComponent(code);
    return `
      <div class="code-wrap">
        <div class="code-head">
          <span>${esc(langLabel)}${hlSet.size > 0 && stepLabel ? ` · <strong style="color:#fbbf24;">Đang chạy ${esc(stepLabel)}</strong>` : ""}</span>
          <button type="button" class="copy-btn" data-copy="${encoded}">Sao chép code</button>
        </div>
        <pre class="code-pre">${linesHtml}</pre>
      </div>
    `;
  }

  return { renderCodeBlock, esc };
})();
