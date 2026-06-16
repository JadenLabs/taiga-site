import React from "react";

// Minimal, dependency-free markdown renderer. Supports the subset our legal
// docs use: # / ## headings, - bullet lists, blank-line paragraphs, **bold**,
// and [text](url) links. Good enough, and keeps the bundle tiny.

function renderInline(text, keyPrefix) {
  const nodes = [];
  let remaining = text;
  let key = 0;
  const pattern = /(\*\*([^*]+)\*\*)|(\[([^\]]+)\]\(([^)]+)\))/;

  while (remaining.length) {
    const m = remaining.match(pattern);
    if (!m) {
      nodes.push(remaining);
      break;
    }
    if (m.index > 0) nodes.push(remaining.slice(0, m.index));

    if (m[1]) {
      nodes.push(
        <strong key={`${keyPrefix}-b-${key++}`} className="font-semibold text-base-content">
          {m[2]}
        </strong>
      );
    } else if (m[3]) {
      const external = /^https?:\/\//.test(m[5]);
      nodes.push(
        <a
          key={`${keyPrefix}-a-${key++}`}
          href={m[5]}
          className="link link-primary"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {m[4]}
        </a>
      );
    }
    remaining = remaining.slice(m.index + m[0].length);
  }
  return nodes;
}

export function Markdown({ source }) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let list = null;
  let para = [];
  let k = 0;

  const flushPara = () => {
    if (para.length) {
      blocks.push(
        <p key={`p-${k++}`} className="leading-relaxed text-base-content/80">
          {renderInline(para.join(" "), `p${k}`)}
        </p>
      );
      para = [];
    }
  };
  const flushList = () => {
    if (list) {
      blocks.push(
        <ul key={`ul-${k++}`} className="list-disc space-y-1.5 pl-6 text-base-content/80 marker:text-primary">
          {list.map((item, i) => (
            <li key={i}>{renderInline(item, `li${k}-${i}`)}</li>
          ))}
        </ul>
      );
      list = null;
    }
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line.trim()) {
      flushPara();
      flushList();
      continue;
    }
    if (line.startsWith("## ")) {
      flushPara();
      flushList();
      blocks.push(
        <h2 key={`h2-${k++}`} className="mt-10 mb-1 text-xl font-bold text-base-content">
          {renderInline(line.slice(3), `h2${k}`)}
        </h2>
      );
    } else if (line.startsWith("# ")) {
      flushPara();
      flushList();
      blocks.push(
        <h1 key={`h1-${k++}`} className="mb-2 text-3xl font-bold tracking-tight text-base-content">
          {line.slice(2)}
        </h1>
      );
    } else if (/^[-*]\s+/.test(line)) {
      flushPara();
      if (!list) list = [];
      list.push(line.replace(/^[-*]\s+/, ""));
    } else {
      flushList();
      para.push(line.trim());
    }
  }
  flushPara();
  flushList();

  return <div className="space-y-4">{blocks}</div>;
}
