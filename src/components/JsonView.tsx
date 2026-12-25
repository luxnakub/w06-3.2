// แสดง JSON แบบจัดรูปแบบและใส่สีตามชนิดข้อมูล
function highlight(json: string) {
  const escaped = json.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return escaped.replace(
    /("(\\u[a-fA-F0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false)\b|\bnull\b|-?\d+(\.\d+)?([eE][+-]?\d+)?)/g,
    (match) => {
      let cls = 'json-number';
      if (match.startsWith('"')) cls = match.endsWith(':') ? 'json-key' : 'json-string';
      else if (match === 'true' || match === 'false') cls = 'json-bool';
      else if (match === 'null') cls = 'json-null';
      return `<span class="${cls}">${match}</span>`;
    }
  );
}

export function JsonView({ value }: { value: unknown }) {
  const text = JSON.stringify(value, null, 2);
  return (
    <pre
      className="h-full overflow-auto p-4 font-mono text-[13px] leading-relaxed text-slate-200"
      dangerouslySetInnerHTML={{ __html: highlight(text) }}
    />
  );
}
